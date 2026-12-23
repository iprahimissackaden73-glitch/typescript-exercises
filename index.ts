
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
    email: "iprhim@example.com"
 
};


console.log(user);



