import {useState} from "react";
import {useAuth} from "@/hooks/useAuth.js";
import {useNavigate} from "react-router-dom";
import Input from "@/components/ui/Input.jsx";
import Button from "@/components/ui/Button.jsx";

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)
    const {login} = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError(null)

        try {
            await login({email, password})
            navigate("/dashboard")
        } catch (e) {
            setError(`Неверный логин или пароль`)
            if(e.message.includes("Failed to fetch")) {
                setError("Ошибка подключения к серверу")
            }
            console.error("Неверный логин или пароль", e.message)
        }
    }

    return (
        <div className="bg-bcg-main bg-[url(/images/hero/bck.png)] bg-no-repeat bg-position-[40px] w-full h-screen grid grid-cols-1 p-10 relative">
            <div className="col-start-1 row-start-1">
                <img src="/icons/logo.png" alt="site logo for login page"/>
            </div>

            <div className="col-start-2 row-start-2 pr-73 pb-20">
                <form className="flex flex-col gap-10">
                    <h2 className="text-center text-64">Log in</h2>

                    <div className="flex flex-col gap-10 ">
                        <Input type="email" placeholder="Login/Email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-bcg-input py-25 pl-42 rounded-full  placeholder:text-xl focus-visible:outline-none shadow-inner-input placeholder-black text-xl"/>

                        <Input type="password" placeholder="Login/Email" value={password} onChange={(e) => setPassword(e.target.value)} className="bg-bcg-input py-25 pl-42 rounded-full  placeholder:text-xl focus-visible:outline-none shadow-inner-input placeholder-black text-xl"/>


                        <div className="flex gap-3">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <input type="radio" name="remember" className="sr-only peer" />

                                <span className="relative w-5 h-5 border-2 border-black rounded-full">
                                    <span className="absolute inset-1 bg-black rounded-full opacity-0 peer-checked:opacity-100"></span>
                                </span>
                                <span>Keep in acc / idk chto pisat</span>
                            </label>

                        </div>
                    </div>

                    <Button className="bg-bcg-btn text-xl py-6 px-72 rounded-full text-black transform uppercase" onClick={handleSubmit} text="Enter"/>

                    {error && <p className="text-red-500 text-center pb-10">{error}</p>}
                </form>
            </div>

        </div>
    )
}