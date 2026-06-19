-- Create ENUMs
CREATE TYPE platform_type AS ENUM ('android', 'ios');
CREATE TYPE partner_status AS ENUM ('pending', 'accepted', 'blocked');
CREATE TYPE session_mode AS ENUM ('free', 'goal', 'pomodoro');
CREATE TYPE session_status AS ENUM ('waiting', 'active', 'break', 'ended');

-- Create Users table (Public profile, maps to auth.users)
CREATE TABLE users (
    id UUID PRIMARY KEY REFERENCES auth.users(id),
    name TEXT NOT NULL,
    avatar_url TEXT,
    phone TEXT UNIQUE,
    platform platform_type,
    streak_count INT DEFAULT 0,
    last_session_date DATE,
    allowed_apps TEXT[],
    grace_period_seconds INT DEFAULT 30,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Partners table
CREATE TABLE partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id) NOT NULL,
    partner_id UUID REFERENCES users(id) NOT NULL,
    status partner_status DEFAULT 'pending',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Sessions table
CREATE TABLE sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    room_code TEXT UNIQUE NOT NULL,
    host_id UUID REFERENCES users(id) NOT NULL,
    partner_id UUID REFERENCES users(id),
    mode session_mode DEFAULT 'free',
    goal_minutes INT,
    grace_period_seconds INT DEFAULT 30,
    status session_status DEFAULT 'waiting',
    started_at TIMESTAMPTZ,
    ended_at TIMESTAMPTZ,
    agora_channel TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Session Participants table
CREATE TABLE session_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    subject TEXT,
    camera_on BOOLEAN DEFAULT true,
    total_study_seconds INT DEFAULT 0,
    joined_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create Breaches table
CREATE TABLE breaches (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    app_detected TEXT,
    detected_at TIMESTAMPTZ DEFAULT NOW(),
    returned_at TIMESTAMPTZ,
    alerted_partner BOOLEAN DEFAULT false
);

-- Create Breaks table
CREATE TABLE breaks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES sessions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES users(id),
    duration_minutes INT NOT NULL,
    started_at TIMESTAMPTZ DEFAULT NOW(),
    ended_at TIMESTAMPTZ,
    returned_early BOOLEAN DEFAULT false
);

-- ENABLE ROW LEVEL SECURITY
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE session_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE breaches ENABLE ROW LEVEL SECURITY;
ALTER TABLE breaks ENABLE ROW LEVEL SECURITY;

-- RLS POLICIES

-- Users can read their own data or data of their accepted partners
CREATE POLICY "Users can read own data" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can read partners data" ON users
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM partners
            WHERE status = 'accepted'
            AND (
                (user_id = auth.uid() AND partner_id = users.id) OR
                (partner_id = auth.uid() AND user_id = users.id)
            )
        )
    );

CREATE POLICY "Users can update own data" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Partners
CREATE POLICY "Users can read own partnerships" ON partners
    FOR SELECT USING (auth.uid() = user_id OR auth.uid() = partner_id);

CREATE POLICY "Users can create partnerships" ON partners
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their partnerships" ON partners
    FOR UPDATE USING (auth.uid() = user_id OR auth.uid() = partner_id);

-- Sessions
CREATE POLICY "Users can read their sessions" ON sessions
    FOR SELECT USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Users can create sessions" ON sessions
    FOR INSERT WITH CHECK (auth.uid() = host_id);

CREATE POLICY "Users can update their sessions" ON sessions
    FOR UPDATE USING (auth.uid() = host_id OR auth.uid() = partner_id);

-- Session Participants
CREATE POLICY "Users can read session participants for their sessions" ON session_participants
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM sessions
            WHERE sessions.id = session_participants.session_id
            AND (sessions.host_id = auth.uid() OR sessions.partner_id = auth.uid())
        )
    );

CREATE POLICY "Users can insert themselves into session participants" ON session_participants
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own participant state" ON session_participants
    FOR UPDATE USING (auth.uid() = user_id);

-- Breaches
CREATE POLICY "Users can read breaches for their sessions" ON breaches
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM sessions
            WHERE sessions.id = breaches.session_id
            AND (sessions.host_id = auth.uid() OR sessions.partner_id = auth.uid())
        )
    );

CREATE POLICY "Users can insert their own breaches" ON breaches
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own breaches" ON breaches
    FOR UPDATE USING (auth.uid() = user_id);

-- Breaks
CREATE POLICY "Users can read breaks for their sessions" ON breaks
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM sessions
            WHERE sessions.id = breaks.session_id
            AND (sessions.host_id = auth.uid() OR sessions.partner_id = auth.uid())
        )
    );

CREATE POLICY "Users can insert their own breaks" ON breaks
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own breaks" ON breaks
    FOR UPDATE USING (auth.uid() = user_id);
