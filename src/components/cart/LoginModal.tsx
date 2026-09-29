interface Props {
  open: boolean;
  onLogin: () => void;
  onRegister: () => void;
}

export default function LoginModal({
  open,
  onLogin,
  onRegister,
}: Props) {

  if (!open) return null;

  return (
    <div className="login-overlay">

      <div className="login-box">

        <h2>Login Required</h2>

        <p>
          Please login before checkout.
        </p>

        <button
          className="primary-btn"
          onClick={onLogin}
        >
          Login
        </button>

        <button
          className="secondary-btn"
          onClick={onRegister}
        >
          Register
        </button>

      </div>

    </div>
  );
}