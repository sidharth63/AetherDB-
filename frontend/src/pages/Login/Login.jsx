import AuthBackground from "../../components/auth/AuthBackground";
import LoginCard from "../../components/auth/LoginCard";
import LoginForm from "../../components/auth/LoginForm";

export default function Login() {
  return (
    <AuthBackground>
      <LoginCard>

        <div className="space-y-8">

          <div className="text-center">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-600 text-4xl shadow-xl">
              ✦
            </div>

            <h1 className="text-4xl font-bold text-white">
              AetherDB
            </h1>

            <p className="mt-3 text-gray-400">
              AI-Powered Database Workspace
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">

            <h2 className="text-xl font-semibold text-white">
              Welcome Back 👋
            </h2>

            <p className="mt-2 text-sm text-gray-400">
              Continue building with AetherDB.
            </p>

            <LoginForm />

          </div>

        </div>

      </LoginCard>
    </AuthBackground>
  );
}