let isLogin = false;

    const form = document.getElementById('auth-form');
    const toggleLink = document.getElementById('toggle-link');
    const toggleText = document.getElementById('toggle-text');
    const formTitle = document.getElementById('form-title');

    const nameField = document.getElementById('name-field');
    const numberField = document.getElementById('number-field');
    const nameInput = document.getElementById('name');
    const numberInput = document.getElementById('number');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    const nameRegex = /^[A-Za-z ]{3,}$/;
    const numberRegex = /^\d{11}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

    function updateFormMode() {
      formTitle.textContent = isLogin ? 'Login' : 'Register';
      nameField.style.display = isLogin ? 'none' : 'block';
      numberField.style.display = isLogin ? 'none' : 'block';

      toggleText.innerHTML = isLogin
        ? `Don't have an account? <a href="#" id="toggle-link">Register</a>`
        : `Already have an account? <a href="#" id="toggle-link">Login</a>`;

      document.getElementById('toggle-link').addEventListener('click', toggleFormMode);
      form.reset();
    }

    function toggleFormMode(e) {
      e.preventDefault();
      isLogin = !isLogin;
      updateFormMode();
    }

    toggleLink.addEventListener('click', toggleFormMode);

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = nameInput.value.trim();
      const number = numberInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();
      const password = passwordInput.value.trim();

      let isValid = true;

      if (!emailRegex.test(email)) {
        emailInput.classList.add('is-invalid');
        isValid = false;
      } else emailInput.classList.remove('is-invalid');

      if (!passwordRegex.test(password)) {
        passwordInput.classList.add('is-invalid');
        isValid = false;
      } else passwordInput.classList.remove('is-invalid');

      if (!isLogin) {
        if (!nameRegex.test(name)) {
          nameInput.classList.add('is-invalid');
          isValid = false;
        } else nameInput.classList.remove('is-invalid');

        if (!numberRegex.test(number)) {
          numberInput.classList.add('is-invalid');
          isValid = false;
        } else numberInput.classList.remove('is-invalid');
      }

      if (!isValid) return;

      let users = JSON.parse(localStorage.getItem('users')) || [];

      if (isLogin) {
        const matchedUser = users.find(user => user.email === email && user.password === password);
        if (matchedUser) {
          Swal.fire('Login Successful', `Welcome, ${matchedUser.name}!`, 'success').then(() => {
            localStorage.setItem('loggedInUser', JSON.stringify(matchedUser));
            window.location.href = 'welcome.html';
          });
        } else {
          Swal.fire('Login Failed', 'Invalid email or password.', 'error');
        }
      } else {
        const alreadyExists = users.some(user => user.email === email);
        if (alreadyExists) {
          Swal.fire('Already Registered', 'Please login instead.', 'warning');
        } else {
          const newUser = { name, number, email, password };
          users.push(newUser);
          localStorage.setItem('users', JSON.stringify(users));
          Swal.fire('Registered!', 'You can now login.', 'success');
          isLogin = true;
          updateFormMode();
        }
      }

      form.reset();
    });