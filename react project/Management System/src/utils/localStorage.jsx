const employees = [
    {
        id: 1,
        firstName: "Aman",
        email: "aman@company.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 1,
            completed: 1,
            failed: 0
        },
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Create Landing Page",
                taskDescription: "Design and develop new product landing page",
                taskDate: "2024-11-01",
                category: "Frontend"
            },
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "API Integration",
                taskDescription: "Integrate payment gateway API",
                taskDate: "2024-10-28",
                category: "Backend"
            }
        ]
    },
    {
        id: 2,
        firstName: "Neha",
        email: "neha@company.com",
        password: "123",
        taskCounts: {
            active: 2,
            newTask: 1,
            completed: 0,
            failed: 0
        },
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "SEO Optimization",
                taskDescription: "Improve website SEO ranking",
                taskDate: "2024-11-02",
                category: "Marketing"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Content Writing",
                taskDescription: "Write blog articles for product launch",
                taskDate: "2024-11-03",
                category: "Content"
            }
        ]
    },
    {
        id: 3,
        firstName: "Vikram",
        email: "vikram@company.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 0,
            completed: 1,
            failed: 1
        },
        tasks: [
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Server Setup",
                taskDescription: "Configure cloud server environment",
                taskDate: "2024-10-25",
                category: "DevOps"
            },
            {
                active: false,
                newTask: false,
                completed: false,
                failed: true,
                taskTitle: "Security Audit",
                taskDescription: "Perform application security testing",
                taskDate: "2024-10-27",
                category: "Security"
            }
        ]
    },
    {
        id: 4,
        firstName: "Meera",
        email: "meera@company.com",
        password: "123",
        taskCounts: {
            active: 2,
            newTask: 1,
            completed: 0,
            failed: 0
        },
        tasks: [
            {
                active: true,
                newTask: true,
                completed: false,
                failed: false,
                taskTitle: "Mobile UI Design",
                taskDescription: "Design app screens for Android and iOS",
                taskDate: "2024-11-04",
                category: "UI/UX"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "User Testing",
                taskDescription: "Conduct usability testing sessions",
                taskDate: "2024-11-05",
                category: "Testing"
            }
        ]
    },
    {
        id: 5,
        firstName: "Rahul",
        email: "rahul@company.com",
        password: "123",
        taskCounts: {
            active: 1,
            newTask: 0,
            completed: 1,
            failed: 0
        },
        tasks: [
            {
                active: false,
                newTask: false,
                completed: true,
                failed: false,
                taskTitle: "Database Backup",
                taskDescription: "Take full backup of production database",
                taskDate: "2024-10-26",
                category: "Database"
            },
            {
                active: true,
                newTask: false,
                completed: false,
                failed: false,
                taskTitle: "Bug Fixing",
                taskDescription: "Fix login authentication issue",
                taskDate: "2024-11-02",
                category: "Development"
            }
        ]
    }
];

const admin = [{
    id: 1,
    email: "superadmin@company.com",
    password: "admin123"
}];
export const setLocalStorage = ()=>{
    localStorage.setItem('employees',JSON.stringify(employees))
    localStorage.setItem('admin',JSON.stringify(admin))
}
export const getLocalStorage = ()=>{
    const employees = JSON.parse(localStorage.getItem('employees'))
    const admin = JSON.parse(localStorage.getItem('admin'))

    return {employees,admin}
}
