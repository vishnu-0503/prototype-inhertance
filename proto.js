function  User(name, email){
    this.name=name;
    this.email=email;
}
User.prototype.login = function() {
    console.log(this.name + " has logged in.");
}
const user1 = new User("cvr", "cvr123@gmail.com");
console.log(user1.name);
console.log(user1.email);
user1.login();


function Student(name,email,rollno){
    User.call(this,name,email);
    this.rollno=rollno;
}
Student.prototype=Object.create(User.prototype);
Student.prototype.constructor=Student;
Student.prototype.register=function() {
    console.log(this.name + " has registered.");
}
let student=new Student("sai","sai@gmail.com",232);
let s1=new Student("cvr","cvr@gmail.com",123);
console.log("Student Details:");
console.log(s1.name);
console.log(s1.email);
console.log(s1.rollno);
s1.login();
s1.register();

function Organizer(name, email,department){
    User.call(this,name,email);
    this.department=department;
}
Organizer.prototype=Object.create(User.prototype);
Organizer.prototype.constructor=Organizer;
let org=new Organizer("paul","paul@gmail.com","IT");
let org1=new Organizer("cvr", "cvr@gmail.com", "Computer Science");
console.log("Organizer Details:");
console.log(org1.name);
console.log(org1.email);
console.log(org1.department);
org1.login();
