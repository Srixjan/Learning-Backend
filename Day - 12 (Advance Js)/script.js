
function createUserManager() {
    let users = [];
    
    function validateUsers(user) {
        const error = [];

        if (!Number.isInteger(user.id) || user.id <= 0) {
            error.push("Invalid Id");
        }

        if (typeof user.name !== 'string' || user.name.trim() === "") {
            error.push("Invalid name");
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (typeof user.email !== 'string' || !emailPattern.test(user.email)) {
            error.push("Invalid email");
        }

        if (!Number.isInteger(user.age) || user.age < 18) {
            error.push("Age must be above 18");
        }

        if (typeof user.active !== 'boolean') {
            error.push("active must be a boolean");
        }
        return error;
    }

    function response(success, message, data = null) {
        return {
            success,
            message, 
            data
        }
    } 

    return {
        adduser(user) {
            if (!user || typeof user !== 'object' || Array.isArray(user)) {
                return response(false, "Invalid user Object");
            }

            const errors = validateUsers(user);

            if (errors.length > 0)  {
                return response(false, "Validation Failed", errors);
            }

            if (users.some(item => item.id === user.id)) {
                return response(false, "User ID already exists");
            }

            if (users.some(item => item.email.toLowerCase() === user.email.toLowerCase())) {
                return response(false, "User email already exists");
            }

            users.push({...user});
            return response(true, "User added succesfully", {...user});
        },

        getUser(id) {
            const user = users.find(item => item.id === id);
            
            if(!user) {
                return response(false, "No user was found!");
            }

            return response(true, "User found", {...user});
        },

        updateUser(id, data) {
            if(!id)
            
            if (!data || typeof data !== 'object' || Array.isArray(data)) {
                return response(false, "Invalid data object");
            }

            const user = users.find(item => item.id === id);

            if (!user) {
                return response(false, "No user was found");
            }

            user.name = data.name;
            user.age = data.age;

            return response(true, "Updated succesfully", {...user})
        },

        deleteUser(id) {
            if(!id || typeof 'id' !== 'number' || Number.isInteger(id)) {
                response(false, "User id was invalid");
            }

            const user = users.find(item => item.id === id)
            
            if (!user) {
                return response(false, "No user was found", ...users);
            }

            users = users.filter(item => item.id !== id)

            return response(true, "Deleted Succesfully")
        },

        getAllUsers() {
            return users.map(user => ({...user}))
        },

        getActiveUsers() {
            return users.filter(item => item.active).map(user => ({ ...user }));
        },

        getUsersByRoles(role) {
            return users.filter(item => item.role === role).map(user => ({...user}));
        },

        searchUsers(query) {
            if (typeof query !== "string") {
                return []
            }

            const searchTerm = query.trim().toLowerCase();
            return users.filter(user => {
                return (
                    user.name.toLowerCase().includes(searchTerm) ||
                    user.email.toLowerCase().includes(searchTerm)
                );
            }).map(user => ({...user}))
        },

        getUserStatistics() {
            const totalUsers = users.length;

            const activeUsers = users.filter(user => user.active).length;

            const inactiveUsers = totalUsers - activeUsers;

            const roleStatistics = users.reduce((result, user) => {
                result[user.role] = (result[user.role] || 0) + 1;
                return result;
            }, {}
            );

            return {
                totalUsers,
                activeUsers,
                inactiveUsers,
                roleStatistics
            };
        }
    };
}

const user = {
    id: 1,
    name: "Ramiz",
    email: "ramiz@example.com",
    age: 20,
    role: "student",
    active: true
}

const user_1 = {
    id: 2,
    name: "Srijan",
    email: "srijan@example.com",
    age: 22,
    role: "student",
    active: true
}

const user_2 = {
    id: 3,
    name: "Lewis Hamilton",
    email: "lewis@example.com",
    age: 41,
    role: "teacher",
    active: false
}

// const updateUser =  {
//     name: "Srijan",
//     age: 22,
// }

const userManager = createUserManager();
console.log(userManager.adduser(user))
console.log(userManager.adduser(user_1))
console.log(userManager.adduser(user_2))
// console.log(userManager.deleteUser(1))
// console.log(userManager.getUser(1))
console.log(userManager.getAllUsers())
console.log(userManager.getActiveUsers())
console.log(userManager.getUsersByRoles('teacher'))