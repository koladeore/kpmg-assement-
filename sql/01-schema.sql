CREATE TABLE Tasks (
  TaskID integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  Title varchar(200) NOT NULL CHECK (Title ~ '[^[:space:]]'),
  Description varchar(500),
  Status varchar(20) NOT NULL DEFAULT 'pending' CHECK (Status IN ('pending','completed')),
  Priority varchar(20) NOT NULL DEFAULT 'medium' CHECK (Priority IN ('low','medium','high')),
  CreatedAt timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX tasks_newest ON Tasks (CreatedAt DESC, TaskID DESC);
