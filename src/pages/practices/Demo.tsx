import React, { useState } from "react";

interface UserDTO {
    id: number;
    name: string;
    email: string;
}

const userDTO: UserDTO = {
    id: 1,
    name: "jk prasad",
    email: "prasadjk2241@gmail.com",
};

function Demo() {
    const [user, setUser] = useState<UserDTO>(() => userDTO);

    return (
        <div className="border rounded-md bg-white p-4">
            <h1 className={""}>{user.id}</h1>
            <h2>{user.name}</h2>
            <h3>{user.email}</h3>
        </div>
    );
}

export default Demo;
