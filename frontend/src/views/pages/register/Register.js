import React, {useState} from 'react';
import { useAuthStore } from '../../../store/authStore';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../../../api/auth';
import { employeeAPI } from '../../../api/employee';
import { useEmployeeStore } from '../../../store/employeeStore';
import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react';
import CIcon from '@coreui/icons-react';
import logoImage from '../../../assets/images/logo.png';
import { cilLockLocked, cilUser } from '@coreui/icons';
import { toast } from 'react-hot-toast';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const setAuth = useAuthStore(state => state.setAuth);
  const setEmployeesStore = useEmployeeStore(state => state.setEmployeesStore);
  const navigate = useNavigate();
  const credentials = {
    username,
    email,
    password,
    repeatPassword
  };
  
  const handleRegister = async () => {
    if (credentials.password !== credentials.repeatPassword) {
      toast.error("Passwords do not match");
      return;
    }
    if (credentials.username === '' || credentials.email === '' || credentials.password === '' || credentials.repeatPassword === '') {
      toast.error("All fields are required");
      return;
    }
    if (credentials.email.includes('@') === false) {
      toast.error("Invalid email");
      return;
    }
    if (credentials.password.length < 8) {
      toast.error("Password must be at least 8 characters long");
      return;
    }
    
    try {
      const response = await authAPI.register(credentials);
      if (response.status === 200) {
        setAuth(response.token, response.user);
        const users = await employeeAPI.getEmployees();
        setEmployees(users);
        toast.success(response.message);
        navigate('/');
      } else if (response.status === 400) {
        toast.error(response.message);
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Registration failed");
    }
  }
  
  const handleSubmit = (e) => {
    e.preventDefault();
    handleRegister();
  }

  return (
    <div className="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
      
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={9} lg={7} xl={6}>
            <CCard className="mx-4">
              <CCardBody className="p-4">
                <CForm validated={true}>
                  <img src={logoImage} alt="OutfitPack" style={{margin:'auto', display:'block'}} width={100} height={100} />
                  <p className="text-body-secondary">Create your account</p>
                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilUser} />
                    </CInputGroupText>
                    <CFormInput placeholder="Username" autoComplete="username" value={username} onChange={(e) => setUsername(e.target.value)} />
                  </CInputGroup>
                  <CInputGroup className="mb-3">
                    <CInputGroupText>@</CInputGroupText>
                    <CFormInput placeholder="Email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </CInputGroup>
                  <CInputGroup className="mb-3">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="Password"
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      
                    />
                  </CInputGroup>
                  <CInputGroup className="mb-4">
                    <CInputGroupText>
                      <CIcon icon={cilLockLocked} />
                    </CInputGroupText>
                    <CFormInput
                      type="password"
                      placeholder="Repeat password"
                      autoComplete="new-password"
                      value={repeatPassword}
                      onChange={(e) => setRepeatPassword(e.target.value)}
                      
                      validate={{
                        required: {
                          value: true,
                          message: 'Repeat password is required'
                        },
                        validate: (value) => {
                          return value === password || 'Passwords do not match';
                        }
                      }}
                    />
                  </CInputGroup>
                  <div className="d-grid">
                    <CButton color="success" onClick={handleSubmit}>Create Account</CButton>
                  </div>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default Register
