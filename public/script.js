// Employee Table

fetch('/employees')
.then(res => res.json())
.then(data => {

    document.getElementById('employeeCount').innerText = data.length;

    let tbody = document.querySelector('#employeeTable tbody');

    data.forEach(emp => {

        tbody.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.email}</td>
            <td>${emp.department}</td>
            <td>${emp.attendance}</td>
            <td>${emp.task_status}</td>
            <td>
                <button onclick="deleteEmployee(${emp.id})">
                    Delete
                </button>
            </td>
        </tr>
        `;

    });

});

// Production Count

fetch('/production')
.then(res => res.json())
.then(data => {
    document.getElementById('productionCount').innerText = data.length;
});

// Inventory Count

fetch('/inventory')
.then(res => res.json())
.then(data => {
    document.getElementById('inventoryCount').innerText = data.length;
});

// Sales Count

fetch('/sales')
.then(res => res.json())
.then(data => {
    document.getElementById('salesCount').innerText = data.length;
});

// Add Employee

const form = document.getElementById('employeeForm');

form.addEventListener('submit', async (e) => {

    e.preventDefault();

    const employee = {

        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        department: document.getElementById('department').value,
        attendance: document.getElementById('attendance').value,
        task_status: document.getElementById('status').value

    };

    await fetch('/employees', {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(employee)

    });

    alert('Employee Added Successfully');

    location.reload();

});

// Delete Employee

async function deleteEmployee(id){

    if(confirm('Delete Employee?')){

        await fetch(`/employees/${id}`,{
            method:'DELETE'
        });

        alert('Employee Deleted Successfully');

        location.reload();

    }

}

// Logout

function logout(){

    if(confirm('Are you sure you want to logout?')){

        window.location.href = '/';

    }

}

// Dashboard Chart

Promise.all([
    fetch('/employees').then(res => res.json()),
    fetch('/production').then(res => res.json()),
    fetch('/inventory').then(res => res.json()),
    fetch('/sales').then(res => res.json())
])
.then(([employees, production, inventory, sales]) => {

    const ctx = document.getElementById('dashboardChart');

    new Chart(ctx, {

        type: 'bar',

        data: {

            labels: [
                'Employees',
                'Production',
                'Inventory',
                'Sales'
            ],

            datasets: [{
                label: 'Module Records',

                data: [
                    employees.length,
                    production.length,
                    inventory.length,
                    sales.length
                ]
            }]
        }

    });

});