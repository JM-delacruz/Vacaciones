export default function LoadingButton({ 
  children, 
  loading = false, 
  disabled = false,
  onClick,
  style = {},
  ...props 
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        position: 'relative',
        opacity: disabled || loading ? 0.6 : 1,
        cursor: disabled || loading ? 'not-allowed' : 'pointer',
        ...style
      }}
      {...props}
    >
      {loading && (
        <div style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: 'translate(-50%, -50%)'
        }}>
          <div style={{
            width: '20px',
            height: '20px',
            border: '3px solid rgba(255,255,255,0.3)',
            borderTop: '3px solid white',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite'
          }}></div>
        </div>
      )}
      <span style={{ opacity: loading ? 0 : 1 }}>
        {children}
      </span>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}
