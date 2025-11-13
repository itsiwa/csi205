import { useRef, useState } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { verifyUser } from '../data/user';

const Login = ({ setToken, setRole }) => {
    const userRef = useRef();
    const passRef = useRef();
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        const username = userRef.current.value;
        const password = passRef.current.value;

        const result = verifyUser(username, password);
        
        if (result) {
            setToken(result.token);
            setRole(result.role);
            setError('');
        } else {
            setError('ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง');
            userRef.current.value = '';
            passRef.current.value = '';
            userRef.current.focus();
        }
    };

    return (
        <div 
            className="d-flex justify-content-center align-items-center" 
            style={{ 
                minHeight: '100vh',
                backgroundColor: '#1e1e1e'
            }}
        >
            <div 
                style={{ 
                    width: '520px',
                    padding: '45px',
                    backgroundColor: '#2c2c2c',
                    borderRadius: '15px',
                    boxShadow: '0 4px 25px rgba(0, 0, 0, 0.5)',
                    textAlign: 'center',
                    color: '#f5f5f5'
                }}
            >
                {error && (
                    <Alert variant="danger" className="mb-3">
                        {error}
                    </Alert>
                )}

                <Form onSubmit={handleLogin}>
                    {/* USER */}
                    <Form.Group 
                        className="mb-3 d-flex align-items-center justify-content-between"
                        style={{ gap: '10px' }}
                    >
                        <Form.Label 
                            className="fw-bold mb-0"
                            style={{ width: '80px', textAlign: 'right' }}
                        >
                            Username
                        </Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="user"
                            ref={userRef}
                            required
                            style={{ 
                                flex: 1,
                                padding: '12px',
                                backgroundColor: '#3a3a3a',
                                color: '#fff',
                                border: '2px solid #555',
                                textAlign: 'center'
                            }}
                        />
                    </Form.Group>

                    {/* PASS */}
                    <Form.Group 
                        className="mb-4 d-flex align-items-center justify-content-between"
                        style={{ gap: '10px' }}
                    >
                        <Form.Label 
                            className="fw-bold mb-0"
                            style={{ width: '80px', textAlign: 'right' }}
                        >
                            Password
                        </Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="pass"
                            ref={passRef}
                            required
                            style={{ 
                                flex: 1,
                                padding: '12px',
                                backgroundColor: '#3a3a3a',
                                color: '#fff',
                                border: '2px solid #555',
                                textAlign: 'center'
                            }}
                        />
                    </Form.Group>

                    {/* LOGIN BUTTON */}
                    <Button 
                        variant="success" 
                        type="submit"
                        style={{ 
                            width: '100%', // ✅ ปุ่มเต็มความกว้างกล่อง
                            padding: '14px 0',
                            fontWeight: 'bold',
                            fontSize: '20px',
                            backgroundColor: '#28a745',
                            border: 'none',
                            borderRadius: '10px',
                            boxShadow: '0 3px 10px rgba(0,0,0,0.3)'
                        }}
                    >
                        Login
                    </Button>
                </Form>
            </div>
        </div>
    );
};

export default Login;
