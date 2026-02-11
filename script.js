const users = [
    { id: 1, name: "Anna", age: 22, city: "Moscow", isActive: true },
    { id: 2, name: "Oleg", age: 17, city: "Kazan", isActive: false },
    { id: 3, name: "Ivan", age: 30, city: "Moscow", isActive: true },
    { id: 4, name: "Maria", age: 25, city: "Sochi", isActive: false }
];
//задание 1
function getActiveUsers(usersAr) {
    return usersAr.filter(user => user.isActive)
}
console.log(getActiveUsers(users))

//задание 2
const getUserNames = usersAr => usersAr.map(user => user.name)
console.log(getUserNames(users))

//Задание 3
function findUserById(userId, id) {
    return userId.find(user => user.id == id) || null
}
console.log(findUserById(users, 2))
console.log(findUserById(users, 5))

//задание 4
function getUsersStatistics(usersAr) {
    const total = usersAr.length
    const active = usersAr.filter(user => user.isActive).length
    const inactive = total - active
    return {total, active, inactive}
}
console.log(getUsersStatistics(users))

//Задание 5
function getAverageAge(usersAr) {
    const ageSum = usersAr.reduce((sum, user) => sum + user.age, 0)
    return ageSum / usersAr.length
}
console.log(getAverageAge(users))

//Задание 6
function groupUsersByCity(usersAr) {
    const cities = {
        Moscow: [],
        Kazan: [],
        Sochi: []
    }

    usersAr.forEach(user => {
        cities[user.city].push(user)
    });
    return cities
}
console.log(groupUsersByCity(users))