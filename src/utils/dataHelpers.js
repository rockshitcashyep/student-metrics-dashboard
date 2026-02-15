export const processData = (rawData) => {
    if (!rawData || !Array.isArray(rawData)) return [];

    return rawData.map(item => {
        // Parse percentages "91.67%" -> 91.67
        let score = 0;
        if (typeof item.Score === 'string' && item.Score.includes('%')) {
            score = parseFloat(item.Score.replace('%', ''));
        } else if (typeof item.Score === 'number') {
            score = item.Score;
        }

        // Parse dates
        const startDate = item.Start ? new Date(item.Start) : null;
        const endDate = item.End ? new Date(item.End) : null;

        // Normalize duration (if needed string processing)
        // Assuming it helps to have seconds for sorting
        let durationSeconds = 0;
        // ... complex parsing if duration is "22 minutes 31 seconds"

        return {
            ...item,
            _normalizedScore: score,
            _startDate: startDate,
            _endDate: endDate,
            // Add id if missing
            _id: item.id || Math.random().toString(36).substr(2, 9)
        };
    });
};

export const getUniqueValues = (data, key) => {
    const values = new Set(data.map(item => item[key]).filter(Boolean));
    return Array.from(values).sort();
};

export const filterData = (data, filters) => {
    return data.filter(item => {
        // Subject filter (fuzzy match on Quiz Name if no specific Subject column)
        if (filters.subject && !item['Quiz Name']?.includes(filters.subject)) {
            // Ideally we'd have a 'Subject' column, but we might need to derive it
            // or user selects from "Quiz Name" unique values?
            // Let's assume user filters by "Quiz Name" substring or category
            return false;
        }

        // Date Range (simple implementation)
        // ...

        return true;
    });
};

export const calculateStats = (data) => {
    const totalQuizzes = data.length;
    if (totalQuizzes === 0) return { avgScore: 0, totalQuizzes: 0, maxScore: 0 };

    const totalScore = data.reduce((sum, item) => sum + (item._normalizedScore || 0), 0);
    const maxScore = Math.max(...data.map(item => item._normalizedScore || 0));

    return {
        avgScore: (totalScore / totalQuizzes).toFixed(1),
        totalQuizzes,
        maxScore: maxScore.toFixed(1)
    };
};
