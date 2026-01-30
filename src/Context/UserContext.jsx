import { createContext, useState } from "react"


export let UserContext = createContext()

export function UsercontextProvider(props) {

    const [login, setLogin] = useState(localStorage.getItem("token"))

    return <UserContext.Provider value={{ login, setLogin }}  >
        {props.children}
    </UserContext.Provider>
}