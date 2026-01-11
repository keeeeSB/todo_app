import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import styled from 'styled-components'
import 'react-toastify/dist/ReactToastify.css'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import EditTodo from './components/EditTodo'

const Navbar = styled.nav`
    background: #dbfffe;
    min-height: 8vh;
    display: flex;
    justify-content: space-around;
    align-items: center;
`

const Logo = styled.div`
    font-weight: bold;
    font-size: 23px;
    letter-spacing: 3px;
`

const NavItems = styled.ul`
    display: flex;
    width: 400px;
    max-width: 40%;
    justify-content: space-around;
    list-style: none;
    padding: 0;
    margin: 0;
`

const NavItem = styled.li`
    font-size: 19px;
    font-weight: bold;
    opacity: 0.7;

    &:hover {
        opacity: 1;
    }
`

const NavLink = styled(Link)`
    text-decoration: none;
    color: #333;
`

const Wrapper = styled.div`
  width: 700px;
  max-width: 85%;
  margin: 20px auto;
`

function App() {
    return (
        <Router>
            <Navbar>
                <Logo>TODO</Logo>
                <NavItems>
                    <NavItem>
                        <NavLink to="/todos">Todos</NavLink>
                    </NavItem>
                    <NavItem>
                        <NavLink to="/todos/new">Add New Todo</NavLink>
                    </NavItem>
                </NavItems>
            </Navbar>

            <Wrapper>
                <Routes>
                    <Route path="/" element={<Navigate to="/todos" replace />} />
                    <Route path="/todos" element={<TodoList />} />
                    <Route path="/todos/new" element={<AddTodo />} />
                    <Route path="/todos/:id/edit" element={<EditTodo />} />
                </Routes>
            </Wrapper>

            <ToastContainer position="bottom-center" hideProgressBar />
        </Router>
    )
}

export default App
