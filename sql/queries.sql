SELECT * FROM Tasks WHERE Status = 'pending';
SELECT Status, COUNT(*) AS total FROM Tasks GROUP BY Status;
SELECT * FROM Tasks ORDER BY CreatedAt DESC, TaskID DESC LIMIT 3;
