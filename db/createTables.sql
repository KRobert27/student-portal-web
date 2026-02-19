CREATE DATABASE IF NOT EXISTS timeTable;

USE timeTable;

CREATE TABLE Users(
    UserID INT PRIMARY KEY AUTO_INCREMENT,
    UserName VARCHAR(255) NOT NULL UNIQUE,
    Password VARCHAR(255) NOT NULL,
    Role VARCHAR(255) NOT NULL
);
CREATE TABLE Subjects (
    SubjectID INT PRIMARY KEY AUTO_INCREMENT,
    SubjectName VARCHAR(255) NOT NULL,
    SubjectClass INT NOT NULL,  
    Courses INT NOT NULL,
    Seminars INT NOT NULL,
    Labors INT NOT NULL,
    OwnerID INT NOT NULL,
    FOREIGN KEY (OwnerID) REFERENCES Users(UserID)
);

CREATE TABLE UsersInSubjects(
    UserID INT,
    SubjectID INT ,
    PRIMARY KEY (UserID,SubjectID),
    FOREIGN KEY (UserID) REFERENCES Users(UserID),
    FOREIGN KEY (SubjectID) REFERENCES Subjects(SubjectID)
);

CREATE TABLE Files(
    FileID INT PRIMARY KEY AUTO_INCREMENT,
    FileName VARCHAR(255) NOT NULL,
    SubjectID INT NOT NULL,
    FOREIGN KEY (SubjectID) REFERENCES Subjects(SubjectID)
);

CREATE TABLE Messages(
    MessageID INT PRIMARY KEY AUTO_INCREMENT,
    SenderID INT NOT NULL,
    ReceiverID INT NOT NULL,
    Content TEXT NOT NULL,
    SentAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (SenderID) REFERENCES Users(UserID),
    FOREIGN KEY (ReceiverID) REFERENCES Users(UserID)
);

CREATE TABLE Requests (
    RequestID INT AUTO_INCREMENT PRIMARY KEY,
    TeacherID INT NOT NULL,
    SubjectID INT NOT NULL,
    Day VARCHAR(10) NOT NULL,
    Hour INT NOT NULL,
    Status ENUM('Pending', 'Approved', 'Denied') NOT NULL DEFAULT 'Pending',
    Want VARCHAR(20) NOT NULL,
    FOREIGN KEY (TeacherID) REFERENCES Users(UserID),
    FOREIGN KEY (SubjectID) REFERENCES Subjects(SubjectID)
);

CREATE TABLE TimeTable (
    timeTableID INT AUTO_INCREMENT PRIMARY KEY,
    UserName VARCHAR(255) NOT NULL,
    SubjectName VARCHAR(255) NOT NULL,
    Day VARCHAR(10) NOT NULL,
    Hour INT NOT NULL
);

INSERT INTO Users(UserName,Password,Role) VALUES ('admin','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','admin');
INSERT INTO Users(UserName,Password,Role) VALUES ('teacher1','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','teacher');
INSERT INTO Users(UserName,Password,Role) VALUES ('teacher2','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','teacher');
INSERT INTO Users(UserName,Password,Role) VALUES ('teacher3','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','teacher');
INSERT INTO Users(UserName,Password,Role) VALUES ('student1','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','student');
INSERT INTO Users(UserName,Password,Role) VALUES ('student2','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','student');
INSERT INTO Users(UserName,Password,Role) VALUES ('student3','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','student');
INSERT INTO Users(UserName,Password,Role) VALUES ('student4','$2b$10$X5AkXeUbbEQpVOmzGwQet.VI5uly.aHlhG4fsioyeb09dCyXjpsV6','student');


INSERT INTO Subjects(SubjectName,SubjectClass,Courses,Seminars,Labors,OwnerID) VALUES ('Algorithms ',1,12,12,12,2);
INSERT INTO Subjects(SubjectName,SubjectClass,Courses,Seminars,Labors,OwnerID) VALUES ('Assembly',1,12,11,11,3);
INSERT INTO Subjects(SubjectName,SubjectClass,Courses,Seminars,Labors,OwnerID) VALUES ('Database',2,10,7,7,4);

INSERT INTO UsersInSubjects(UserID,SubjectID) VALUES (2,1);
INSERT INTO UsersInSubjects(UserID,SubjectID) VALUES (3,2);
INSERT INTO UsersInSubjects(UserID,SubjectID) VALUES (4,3);

INSERT INTO Messages(SenderID, ReceiverID, Content) VALUES (7, 8, 'Hello, this is a test message.');