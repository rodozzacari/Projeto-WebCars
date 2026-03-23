import { type ReactNode, createContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebaseConnection";

interface AuthProviderProps {
    children: ReactNode;
}

interface UserProps {
    uid: string;
    name: string | null;
    email: string | null;
}

// 1. Adicione o user e as funções aqui
type AuthContextData = {
    signed: boolean;
    user: UserProps | null;
    loadingAuth: boolean;
    handleInfoUser: ({name, email, uid}: UserProps) => void;
}

// 2. O createContext deve refletir o tipo completo
export const AuthContext = createContext({} as AuthContextData);

function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<UserProps | null>(null); // basta colocar um _ que o programa entende e para 
    //                                                                                                  de reclamar
    const [loadingAuth, setLoadingAuth] = useState(true)

    useEffect(() => {

        const unsub = onAuthStateChanged(auth, (user) => {
            if(user){
                setUser({
                    uid: user.uid,
                    name: user?.displayName,
                    email: user?.email
                })

                setLoadingAuth(false);

            }else{
                setUser(null);
                setLoadingAuth(false);
            }
        })

        return () => {
            unsub();
        }

    }, [])

    function handleInfoUser({ name, email, uid }: UserProps){
        setUser({
            name,
            email,
            uid
        })
    }

    return (
        <AuthContext.Provider 
            value={{
                signed: !!user,
                loadingAuth,
                user,
                handleInfoUser
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;