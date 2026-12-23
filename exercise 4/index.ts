
interface user {
readonly id: number;  
username: string;
password: string;
email?: string;

}

const user: user = {
    id:1,
    username: "iprahim",
    password: "password123",  
    email: "iprahim@example.com"
 
};


console.log(user);



