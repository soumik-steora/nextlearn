import { User } from '@/types/lms';

const STORAGE_KEY = 'lms_user';

export const authService = {
  getCurrentUser(): User | null {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const user = JSON.parse(stored);
    
    // Ensure user has badges (for backwards compatibility with older stored users)
    if (!user.badges || user.badges.length === 0) {
      user.badges = [
        { id: 'badge_1', name: 'First Steps', description: 'Completed your first chapter', earnedAt: new Date('2024-01-10') },
        { id: 'badge_2', name: 'Quick Learner', description: 'Completed 5 contents in one day', earnedAt: new Date('2024-01-12') },
        { id: 'badge_3', name: 'Perfect Score', description: 'Scored 100% in a chapter test', earnedAt: new Date('2024-01-15') },
        { id: 'badge_4', name: 'Practice Master', description: 'Completed 50 practice questions', earnedAt: new Date('2024-01-20') },
        { id: 'badge_5', name: 'Subject Champion', description: 'Passed a subject final test', earnedAt: new Date('2024-01-25') },
        { id: 'badge_6', name: 'Consistency King', description: 'Maintained a 7-day learning streak', earnedAt: new Date('2024-01-28') },
        { id: 'badge_7', name: 'Speed Demon', description: 'Completed 10 lessons in record time', earnedAt: new Date('2024-02-01') },
        { id: 'badge_8', name: 'Top Scorer', description: 'Achieved top 3 in class leaderboard', earnedAt: new Date('2024-02-05') },
      ];
      this.updateUser(user);
    }
    
    return user;
  },

  login(email: string, password: string): User | null {
    // Mock login - in production this would call an API
    const users = this.getAllUsers();
    const user = users.find(u => u.email === email);
    
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      return user;
    }
    return null;
  },

  register(name: string, email: string, password: string, classLevel: string): User {
    const users = this.getAllUsers();
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      class: classLevel,
      enrolledCourses: [],
      completedCourses: [],
      certificates: [
        {
          id: 'cert_demo_1',
          courseId: 'neet_physics',
          courseName: 'NEET Physics Complete Course',
          issuedAt: new Date('2024-01-15'),
        }
      ],
      badges: [
        { id: 'badge_1', name: 'First Steps', description: 'Completed your first chapter', earnedAt: new Date('2024-01-10') },
        { id: 'badge_2', name: 'Quick Learner', description: 'Completed 5 contents in one day', earnedAt: new Date('2024-01-12') },
        { id: 'badge_3', name: 'Perfect Score', description: 'Scored 100% in a chapter test', earnedAt: new Date('2024-01-15') },
        { id: 'badge_4', name: 'Practice Master', description: 'Completed 50 practice questions', earnedAt: new Date('2024-01-20') },
        { id: 'badge_5', name: 'Subject Champion', description: 'Passed a subject final test', earnedAt: new Date('2024-01-25') },
        { id: 'badge_6', name: 'Consistency King', description: 'Maintained a 7-day learning streak', earnedAt: new Date('2024-01-28') },
        { id: 'badge_7', name: 'Speed Demon', description: 'Completed 10 lessons in record time', earnedAt: new Date('2024-02-01') },
        { id: 'badge_8', name: 'Top Scorer', description: 'Achieved top 3 in class leaderboard', earnedAt: new Date('2024-02-05') },
      ]
    };
    
    users.push(newUser);
    localStorage.setItem('lms_all_users', JSON.stringify(users));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    return newUser;
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY);
  },

  updateUser(user: User) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    const users = this.getAllUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
      localStorage.setItem('lms_all_users', JSON.stringify(users));
    }
  },

  getAllUsers(): User[] {
    const stored = localStorage.getItem('lms_all_users');
    return stored ? JSON.parse(stored) : [];
  }
};

// Standalone exports for convenience
export const getCurrentUser = () => authService.getCurrentUser();
export const updateUser = (user: User) => authService.updateUser(user);
export const logout = () => authService.logout();
