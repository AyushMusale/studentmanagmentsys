DELIMITER $$

DROP PROCEDURE IF EXISTS mark_bulk_attendance_json $$

CREATE PROCEDURE mark_bulk_attendance_json (
    IN p_subject_name VARCHAR(100),
    IN p_date DATE,
    IN p_data JSON
)
BEGIN
    DECLARE v_subject_id INT;

    -- Find subject id
    SELECT subject_id INTO v_subject_id
    FROM subjects
    WHERE subject_name = p_subject_name
    LIMIT 1;

    -- If subject not found, stop
    IF v_subject_id IS NULL THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Subject not found';
    END IF;

    -- Insert/Update attendance in bulk
    INSERT INTO attendance (student_id, subject_id, date, status)
    SELECT 
        jt.student_id,
        v_subject_id,
        COALESCE(p_date, CURDATE()),
        jt.status
    FROM JSON_TABLE(p_data, '$[*]' 
        COLUMNS (
            student_id INT PATH '$.student_id',
            status VARCHAR(10) PATH '$.status'
        )
    ) AS jt
    ON DUPLICATE KEY UPDATE status = VALUES(status);
END$$

DELIMITER ;

