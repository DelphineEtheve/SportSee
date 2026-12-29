'use client';

import {useLogin} from "@/hooks/useLogin";
import {useRouter} from "next/navigation";
import {useState } from "react";
import styles from './LoginForm.module.css';

import {
  notifySessionChange,
  SESSION_EVENTS,
} from "@/lib/sessionChannel";

export default function LoginForm() {
  const { login } = useLogin()
  const router = useRouter()
  const [errorMessage, setErrorMessage] = useState("")


async function handleSubmit(event) {
        event.preventDefault();
        setErrorMessage("");
        const formData = new FormData(event.currentTarget)
        const username = formData.get('username')
        const password = formData.get('password')

    try {
        // Authentification de l'utilisateur
        await login({ username, password })

        // Information des autres onglets
        notifySessionChange(SESSION_EVENTS.LOGIN)

        // Accès au dashboard
        router.replace('/dashboard')
    } catch (error) {
        setErrorMessage("La connexion a échoué. Vérifiez vos identifiants et réessayez.")
    }
};

return(
    <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.field}>
            <label htmlFor="username">Nom d&apos;utilisateur</label>
            <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
            />
        </div>
        <div className={styles.field}>
            <label htmlFor="password">Mot de passe</label>
            <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
            />
        </div>

        <button type="submit" className={styles.submitButton}>
            Se connecter
        </button>
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}

        <p className={styles.info}> Mot de passe oublié ?</p>
    </form>
)}