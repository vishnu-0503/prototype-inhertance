class User {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }

    login() {
        console.log(this.name + " has logged in.");
    }
}

class Student extends User {
    constructor(name, email, rollNo) {
        super(name, email);
        this.rollNo = rollNo;
    }

    registerEvent() {
        console.log(this.name + " has registered for an event.");
    }
}

class Organizer extends User {
    constructor(name, email, department) {
        super(name, email);
        this.department = department;
    }

    createEvent() {
        console.log(this.name + " from " + this.department + " has created an event.");
    }
}

let user1 = new User("Rahul", "rahul@gmail.com");
let student1 = new Student("Arjun", "arjun@gmail.com", 101);
let organizer1 = new Organizer("Priya", "priya@gmail.com", "CSE");

console.log("USER:");
user1.login();

console.log("STUDENT:");
student1.login();
student1.registerEvent();

console.log("ORGANIZER:");
organizer1.login();
organizer1.createEvent();