import { useEffect, useState } from 'react'
import TaskCard from './TaskCard'
import './App.css'

// the field names in Task must match field names returned in the JSON from backend.
// the field names in props does not need to match the field names in APP nor the backend JSON response.
type Task = {
  id: number
  title: string
  completed: boolean
}

type TaskPage = {
  content: Task[]
  number: number
  totalPages: number
  totalElements: number
  first: boolean
  last: boolean
}

type TaskFilter = "all" | "completed" | "incomplete";

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [searchText, setSearchText] = useState('');

  // disable load button when its loading tasks. track the get request
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  // disable add button when adding a new task. track the post request
  const [creating, setCreating] = useState(false);
  // disable complete button when completing a task
  const [completing, setCompleting] = useState(false);

  const [csrfToken, setCsrfToken] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [filter, setFilter] = useState<TaskFilter>('all');

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const pageSize = 2;
  const [activeSearch, setActiveSearch] = useState('');

  const [loggingOut, setLoggingOut] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [checkingLogin, setCheckingLogin] = useState(true);
  const [isRegistering, setIsRegistering] = useState(false);

  /*
    1. loadTasks() sends GET /tasks with credentials: "include", so the browser sends its JSESSIONID cookie.
    2. The server uses that ID to find the server-side HTTP session. Login changed the session ID and saved an authenticated SecurityContext in that session.
    3. Spring Security loads that context. Your .anyRequest().authenticated() rule checks whether the request has an authenticated user before allowing it to reach TaskController.
    4. If allowed, getTasks() runs and returns its result.
  */
  async function loadTasks(
    requestedPage: number = 0,
    keyword: string = activeSearch
  ) {
    setErrorMessage('');
    setLoading(true);
    try {
      const trimmedKeyword = keyword.trim();

      let url =
        `http://localhost:8080/tasks?page=${requestedPage}` +
        `&size=${pageSize}` +
        // encodeURIComponent() safely encodes search text for a URL—for example, an & in a title must not become another query parameter.
        `&search=${encodeURIComponent(trimmedKeyword)}`;

      setActiveSearch(trimmedKeyword);

      if (filter == "completed") {
        url += "&completed=true";
      } else if (filter == "incomplete") {
        url += "&completed=false";
      }
      // const means `response` cannot be updated.
      // fetch returns a promise so we need to wait until the real response is ready before we move forward.
      const response = await fetch(url, {
        credentials: "include"
      });

      if (!response.ok) {
        throw new Error("Failed to load tasks");
      }

      const data: TaskPage = await response.json();

      setTasks(data.content);
      setPage(data.number);
      setTotalPages(data.totalPages);
      setTotalElements(data.totalElements);
    } catch (error) {
      console.error(error)
      setErrorMessage('Could not load tasks. Please try again.')
    } finally {
      // finally block will get run no matter try is suceesful or failed
      setLoading(false)
    }
  }

  async function createTask() {
    setErrorMessage('');

    if (newTaskTitle.trim() === '') {
      setErrorMessage('Please enter a valid task title');
      return;
    }

    setCreating(true);

    try {
      const response = await fetch('http://localhost:8080/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken
        },
        credentials: "include",
        body: JSON.stringify({ title: newTaskTitle.trim() }) // convert js object into a JSON
      });

      if (!response.ok) {
        throw new Error("Failed to create task");
      }

      setNewTaskTitle('');
      await loadTasks(0);
    } catch (error) {
      console.error(error);
      setErrorMessage("Could not create task. Please try again");
    } finally {
      setCreating(false);
    }
  }

  async function handleComplete(id: number) {
    setCompleting(true);
    try {
      const response = await fetch(
        `http://localhost:8080/tasks/${id}/complete`, {
          method: 'PUT',
          headers: {
            'X-CSRF-TOKEN': csrfToken
          },
          credentials: "include"
        }
      );
      if (!response.ok) {
        throw new Error("Failed to complete the task");
      }
      await loadTasks(0);
    } catch (error) {
      setErrorMessage("Could not update the task, please try again");
    } finally {
      setCompleting(false);
    }
  }

  async function handleDelete(id: number) {
    try {
      const response = await fetch(`http://localhost:8080/tasks/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          'X-CSRF-TOKEN': csrfToken
        }
      });
      if (!response.ok) {
        throw new Error("Failed to delete the task");
      }
      await loadTasks(0);
    } catch (error) {
      setErrorMessage("Failed to delete the task")
    }
  }

  async function handleEdit(id: number, title: string) {
      const response = await fetch(`http://localhost:8080/tasks/${id}`, {
        method: "PATCH",
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': csrfToken
        },
        body: JSON.stringify({
          title: title
        })
      });
      if (!response.ok) {
        throw new Error("Failed to edit the task");
      }
      const updatedTask = await response.json();
      setTasks(tasks.map((task) => {
        return task.id == id ? updatedTask : task;
      }));
  }

  async function loadCsrfToken() {
    try {
      // The fetch call is not the only part that can fail
      // fetch(...) can reject if the request cannot complete.
      const response = await fetch("http://localhost:8080/auth/csrf", {
        credentials: "include"
      });

      // A 404 or 500 response does not make fetch throw. Our if (!response.ok) throw ... handles that case
      if (!response.ok) {
        throw new Error("Could not load the csrf Token");
      }
      const data : { token: string } = await response.json();
      setCsrfToken(data.token);
    } catch (error) {
      setErrorMessage("Could not load the csrf token");
    }
  }

/*
Only the server-side CSRF token is cleared by your login code. React’s csrfToken state does not change automatically. It still contains token A until your frontend calls setCsrfToken(...).
*/
  async function handleLogin() {
    setErrorMessage('');
    try {
      const response = await fetch("http://localhost:8080/auth/login", {
        method: "POST",
        headers: {
          'X-CSRF-TOKEN': csrfToken,
          "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({email, password}),
      });

      if (!response.ok) {
        throw new Error("failed to login");
      }

      setIsLoggedIn(true);
      setEmail('');
      setPassword('');

      // reached here means there is no error occured and login successfully
      // after login the csrftoken is cleared in backend, but the csrfToken is still there in frontend so we want to clear it and get another csrf token for the signed-in session
      setCsrfToken('');
      await loadCsrfToken();
    } catch (error) {
      setErrorMessage("unable to login");
    }
  }

  async function handleRegister() {
    setErrorMessage('');

    if (!email.trim() || !password.trim()) {
      setErrorMessage('Email and password are reuiqed.');
      return;
    }

    try {
      const response = await fetch(
        'http://localhost:8080/auth/register',
        {
          method: 'POST',
          credentials: 'include',
          headers: {
            'content-type': 'application/json',
            'X-CSRF-TOKEN': csrfToken
          },
          body: JSON.stringify({ email, password })
        }
      );

      if (response.status === 409) {
        setErrorMessage('This email is already registered.');
        return;
      }

      if (response.status === 400) {
        setErrorMessage('Please enter a valid email and password.');
        return;
      }

      if (!response.ok) {
        throw new Error('Registration failed');
      }

      setPassword('');
      setIsRegistering(false);
    } catch {
      setErrorMessage('Unable to register. Please try again.');
    }
  }

  async function handleLogout() {
    setErrorMessage('');
    setLoggingOut(true);

    try {
      const response = await fetch('http://localhost:8080/auth/logout', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'X-CSRF-TOKEN': csrfToken
        }
      });

      if (!response.ok) {
        throw new Error('Failed to log out');
      }

      setIsLoggedIn(false);

      // Remove the previous user's task data from the screen.
      setTasks([]);
      setPage(0);
      setTotalPages(0);
      setTotalElements(0);

      // Reset the task inputs and filters.
      setNewTaskTitle('');
      setSearchText('');
      setActiveSearch('');
      setFilter('all');

      // The old session and its CSRF token are no longer valid.
      setCsrfToken('');
      await loadCsrfToken();
    } catch (error) {
      console.error(error);
      setErrorMessage('Cound not log out. please try again');
    } finally {
      setLoggingOut(false);
    }
  }

  async function checkLogin() {
    try {
      const response = await fetch("http://localhost:8080/auth/me", {
        credentials: "include"
      });

      if (response.ok) {
        setIsLoggedIn(true);
      } else if (response.status === 401 || response.status === 403) {
        setIsLoggedIn(false);
      } else {
        throw new Error("Could not check login status");
      }
    } catch (error) {
      setErrorMessage("Could not check login status. PLease try again");
    } finally {
      setCheckingLogin(false);
    }
  }

  // it runs after App mounts, and React Strict Mode may run it twice in development, as you saw earlier
  useEffect(() => {
    loadCsrfToken();
    checkLogin();
  }, [])

  return (
    <>
      {/* Errors remain visible on both screens. */}
      {errorMessage && <p role="alert">{errorMessage}</p>}

      {checkingLogin ? (
        <p>Checking login...</p>
      ) : isLoggedIn ? (
        <>
          {/* Logged in: logout and task controls. */}
          <button type='button' onClick={handleLogout} disabled={loggingOut || !csrfToken}>
            {loggingOut ? 'Logging out...' : 'Logout'}
          </button>

          <label htmlFor="task-title">New task title</label>
          <input
            id="task-title"
            type="text"
            placeholder='Enter a task title'
            value={newTaskTitle}
            onChange={(event) => { setNewTaskTitle(event.target.value) }}
          />
          <button type='button' onClick={createTask} disabled={creating}>
            {creating ? 'Creating...' : 'Add a Task'}
          </button>
          <label htmlFor="task-filter">show-tasks: </label>
          <select
            id="task-filter"
            value={filter}
            onChange={(event) => {
              setFilter(event.target.value as TaskFilter);
            }}
          >
            <option value="all">All</option>
            <option value="completed">Completed</option>
            <option value="incomplete">Incomplete</option>
          </select>
          <button onClick={() => { loadTasks(0) }} disabled={loading}>
            {loading ? 'Loading...' : 'Load Tasks'}
          </button>
          <button
            onClick={() => loadTasks(page - 1)}
            disabled={loading || page === 0 || totalPages === 0}
          >
            Previous
          </button>

          <span>
            {totalPages === 0
            ? 'No Pages'
            : `Page ${page + 1} of ${totalPages}`}
            {' '} - {totalElements} tasks
          </span>

          <button
            onClick={() => {loadTasks(page + 1)}}
            disabled={loading || page >= totalPages - 1}
          >
            Next
          </button>

          <input
            type="text"
            placeholder='Search Tasks'
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />

          <button
            onClick={() => {loadTasks(0, searchText)}}
            disabled={loading}
          >
            Search
          </button>

          <button
            onClick={() => {
              setSearchText('');
              loadTasks(0, '');
            }}
            disabled={loading}
          >
            Clear
          </button>

          {tasks.length === 0 && <p>No matching tasks.</p>}
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              id={task.id}
              title={task.title}
              completed={task.completed}
              onComplete={handleComplete}
              completing={completing}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </>
      ) : (
        <>
          <h2>{isRegistering ? "Register" : "Login"}</h2>
          {/* Logged out: login controls. */}
          <label htmlFor="email">email</label>
          <input
            id="email"
            type="email"
            placeholder='Enter an Email'
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder='Enter a password'
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button type="button" onClick={isRegistering ? handleRegister : handleLogin} disabled={!csrfToken}>
            {isRegistering ? 'Register' : 'Login'}
          </button>
          <button
            type='button'
            onClick={() => {
              setIsRegistering(!isRegistering);
              setErrorMessage('');
              setPassword('');
            }}
          >
            {isRegistering ? "Already have an account? Login" : "Don't have an account? Register"}
          </button>
        </>
      )}
    </>
  );
}

export default App;
