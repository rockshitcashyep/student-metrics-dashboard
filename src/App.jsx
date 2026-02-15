import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { fetchSheetData } from './services/googleSheetService';
import './index.css';

const LIVE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vR-bZawz82-_o_RRnuk9ypc-FUzEYYXz1i6QOftsu4dFtecBPwgMiNiN2dfdVDTNy86QP7OgzP_L6HL/pub?output=csv';

const COLORS = ['#3b82f6', '#22c55e', '#eab308', '#ef4444', '#8b5cf6', '#06b6d4'];

function App() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);
  const [filters, setFilters] = useState({
    quizName: '',
    minScore: '',
    maxScore: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const rawData = await fetchSheetData(LIVE_SHEET_URL);
        // Process data
        const processed = rawData.map((item, idx) => ({
          ...item,
          id: idx,
          scoreNum: parseFloat(String(item.Score).replace('%', '')) || 0,
          pointsNum: parseInt(item.Points) || 0,
          startDate: item.Start ? new Date(item.Start) : null
        }));
        setData(processed);
      } catch (err) {
        console.error('Error loading data:', err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // Apply filters
  const filteredData = useMemo(() => {
    return data.filter(item => {
      // Quiz name filter
      if (filters.quizName && !item['Quiz Name']?.toLowerCase().includes(filters.quizName.toLowerCase())) {
        return false;
      }
      // Min score filter
      if (filters.minScore && item.scoreNum < parseFloat(filters.minScore)) {
        return false;
      }
      // Max score filter
      if (filters.maxScore && item.scoreNum > parseFloat(filters.maxScore)) {
        return false;
      }
      return true;
    });
  }, [data, filters]);

  // Calculate stats
  const stats = useMemo(() => {
    if (filteredData.length === 0) return { avg: 0, total: 0, highest: 0, totalPoints: 0 };
    const scores = filteredData.map(d => d.scoreNum);
    return {
      avg: (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1),
      total: filteredData.length,
      highest: Math.max(...scores).toFixed(1),
      totalPoints: filteredData.reduce((sum, d) => sum + d.pointsNum, 0)
    };
  }, [filteredData]);

  // Chart data - Subject breakdown
  const subjectData = useMemo(() => {
    const subjects = {};
    filteredData.forEach(item => {
      const name = item['Quiz Name'] || 'Unknown';
      let subject = 'Other';
      if (name.includes('Sci') || name.includes('Phy') || name.includes('Chem') || name.includes('Bio')) subject = 'Science';
      else if (name.includes('Math') || name.includes('Calc')) subject = 'Maths';
      else if (name.includes('Hist')) subject = 'History';
      else if (name.includes('Eng') || name.includes('Grammar')) subject = 'English';
      else if (name.includes('Geog')) subject = 'Geography';

      if (!subjects[subject]) subjects[subject] = { name: subject, count: 0, totalScore: 0 };
      subjects[subject].count++;
      subjects[subject].totalScore += item.scoreNum;
    });
    return Object.values(subjects).map(s => ({
      name: s.name,
      avgScore: Math.round(s.totalScore / s.count),
      tests: s.count
    }));
  }, [filteredData]);

  // Score distribution
  const scoreDistribution = useMemo(() => {
    let high = 0, medium = 0, low = 0;
    filteredData.forEach(item => {
      if (item.scoreNum >= 80) high++;
      else if (item.scoreNum >= 50) medium++;
      else low++;
    });
    return [
      { name: 'Excellent (80%+)', value: high },
      { name: 'Good (50-79%)', value: medium },
      { name: 'Needs Work (<50%)', value: low }
    ].filter(d => d.value > 0);
  }, [filteredData]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getScoreClass = (score) => {
    if (score >= 80) return 'score-badge score-high';
    if (score >= 50) return 'score-badge score-medium';
    return 'score-badge score-low';
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p style={{ color: '#94a3b8' }}>Loading your data...</p>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* Header */}
      <div className="header">
        <h1>📊 Student Performance Dashboard</h1>
        <p>Live data from Google Sheets • {data.length} records loaded</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Average Score</div>
          <div className="value" style={{ color: '#3b82f6' }}>{stats.avg}%</div>
        </div>
        <div className="stat-card">
          <div className="label">Total Tests</div>
          <div className="value" style={{ color: '#22c55e' }}>{stats.total}</div>
        </div>
        <div className="stat-card">
          <div className="label">Highest Score</div>
          <div className="value" style={{ color: '#eab308' }}>{stats.highest}%</div>
        </div>
        <div className="stat-card">
          <div className="label">Total Points</div>
          <div className="value" style={{ color: '#8b5cf6' }}>{stats.totalPoints}</div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="filter-group">
          <label>Quiz Name</label>
          <input
            type="text"
            placeholder="Search quiz..."
            value={filters.quizName}
            onChange={(e) => handleFilterChange('quizName', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Min Score (%)</label>
          <input
            type="number"
            placeholder="0"
            min="0"
            max="100"
            value={filters.minScore}
            onChange={(e) => handleFilterChange('minScore', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Max Score (%)</label>
          <input
            type="number"
            placeholder="100"
            min="0"
            max="100"
            value={filters.maxScore}
            onChange={(e) => handleFilterChange('maxScore', e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Subject</label>
          <select onChange={(e) => handleFilterChange('quizName', e.target.value)}>
            <option value="">All Subjects</option>
            <option value="Sci">Science</option>
            <option value="Math">Maths</option>
            <option value="Hist">History</option>
            <option value="Eng">English</option>
            <option value="Geog">Geography</option>
          </select>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-grid">
        {/* Bar Chart - Subject Performance */}
        <div className="chart-card">
          <h3>Performance by Subject</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={subjectData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#f8fafc' }}
              />
              <Bar dataKey="avgScore" name="Avg Score %" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart - Score Distribution */}
        <div className="chart-card">
          <h3>Score Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={scoreDistribution}
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
                dataKey="value"
              >
                {scoreDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
              />
              <Legend
                verticalAlign="bottom"
                wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart - Score Trend */}
        <div className="chart-card" style={{ gridColumn: 'span 2' }}>
          <h3>Score Trend Over Time</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={filteredData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis
                dataKey="Quiz Name"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                tickFormatter={(val) => val?.substring(0, 15) + '...'}
              />
              <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: '8px' }}
                labelStyle={{ color: '#f8fafc' }}
              />
              <Line
                type="monotone"
                dataKey="scoreNum"
                name="Score %"
                stroke="#22c55e"
                strokeWidth={3}
                dot={{ fill: '#22c55e', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Data Table */}
      <div className="table-container">
        <div className="table-header">
          <h3>📋 All Assessments ({filteredData.length})</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr>
                <th>Quiz Name</th>
                <th>Start</th>
                <th>End</th>
                <th>Duration</th>
                <th>Score</th>
                <th>Points</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, idx) => (
                <tr key={idx}>
                  <td style={{ fontWeight: 500 }}>{row['Quiz Name']}</td>
                  <td style={{ color: '#94a3b8' }}>{row.Start}</td>
                  <td style={{ color: '#94a3b8' }}>{row.End}</td>
                  <td>{row.Duration}</td>
                  <td>
                    <span className={getScoreClass(row.scoreNum)}>
                      {row.Score}%
                    </span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{row.Points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;
