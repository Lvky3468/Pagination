const users = [
  { name: "Aarav Reddy", age: 19, course: "Computer Science" },
  { name: "Priya Sharma", age: 20, course: "Electrical Engineering" },
  { name: "Rahul Kumar", age: 21, course: "Mechanical Engineering" },
  { name: "Ananya Iyer", age: 18, course: "Biotechnology" },
  { name: "Vikram Singh", age: 22, course: "Civil Engineering" },
  { name: "Sneha Patel", age: 19, course: "Information Technology" },
  { name: "Karthik Nair", age: 20, course: "Computer Science" },
  { name: "Meera Joshi", age: 21, course: "Electronics" },
  { name: "Arjun Das", age: 18, course: "Mechanical Engineering" },
  { name: "Pooja Verma", age: 22, course: "Computer Science" },
  { name: "Rohan Mehta", age: 20, course: "Data Science" },
  { name: "Divya Rao", age: 19, course: "Artificial Intelligence" },
  { name: "Siddharth Bose", age: 21, course: "Electrical Engineering" },
  { name: "Ishita Menon", age: 18, course: "Biotechnology" },
  { name: "Aditya Kulkarni", age: 22, course: "Mechanical Engineering" },
  { name: "Nisha Gupta", age: 20, course: "Computer Science" },
  { name: "Manish Yadav", age: 23, course: "Civil Engineering" },
  { name: "Shreya Banerjee", age: 19, course: "Information Technology" },
  { name: "Varun Shetty", age: 21, course: "Electronics" },
  { name: "Deepak Nanda", age: 20, course: "Data Science" },
  { name: "Lavanya Krishna", age: 18, course: "Computer Science" },
  { name: "Yash Jain", age: 22, course: "Artificial Intelligence" },
  { name: "Komal Rathi", age: 19, course: "Biotechnology" },
  { name: "Harsh Agarwal", age: 21, course: "Mechanical Engineering" },
  { name: "Neha Soni", age: 20, course: "Electrical Engineering" },
  { name: "Akash Pandey", age: 23, course: "Civil Engineering" },
  { name: "Ritika Sharma", age: 18, course: "Information Technology" },
  { name: "Om Prakash", age: 21, course: "Computer Science" },
  { name: "Swati Mishra", age: 20, course: "Electronics" },
  { name: "Tejas Reddy", age: 22, course: "Data Science" },
  { name: "Aditi Rao", age: 19, course: "Computer Science" },
  { name: "Rakesh Verma", age: 22, course: "Mechanical Engineering" },
  { name: "Nandini Iyer", age: 20, course: "Biotechnology" },
  { name: "Suresh Kumar", age: 21, course: "Civil Engineering" },
  { name: "Kavya Sharma", age: 18, course: "Electronics" },
  { name: "Vivek Gupta", age: 23, course: "Data Science" },
  { name: "Pallavi Singh", age: 20, course: "Information Technology" },
  { name: "Rohit Nair", age: 21, course: "Computer Science" },
  { name: "Anjali Das", age: 19, course: "Artificial Intelligence" },
  { name: "Kiran Patel", age: 22, course: "Electrical Engineering" },
  { name: "Bhavana Reddy", age: 18, course: "Biotechnology" },
  { name: "Mohit Agarwal", age: 21, course: "Mechanical Engineering" },
  { name: "Deepika Menon", age: 20, course: "Computer Science" },
  { name: "Aravind Krishna", age: 22, course: "Civil Engineering" },
  { name: "Shruti Joshi", age: 19, course: "Data Science" },
  { name: "Tarun Bose", age: 21, course: "Electronics" },
  { name: "Nikita Jain", age: 20, course: "Artificial Intelligence" },
  { name: "Ajay Kulkarni", age: 23, course: "Electrical Engineering" },
  { name: "Pavan Shetty", age: 19, course: "Computer Science" },
  { name: "Riya Banerjee", age: 18, course: "Information Technology" },
  { name: "Sanjay Mishra", age: 22, course: "Mechanical Engineering" },
  { name: "Keerthi Varma", age: 20, course: "Biotechnology" },
  { name: "Abhishek Pandey", age: 21, course: "Civil Engineering" },
  { name: "Madhavi Rao", age: 19, course: "Computer Science" },
  { name: "Gaurav Soni", age: 23, course: "Data Science" },
  { name: "Isha Patel", age: 18, course: "Artificial Intelligence" },
  { name: "Kunal Rathi", age: 22, course: "Electronics" },
  { name: "Preeti Nanda", age: 20, course: "Information Technology" },
  { name: "Arpit Sharma", age: 21, course: "Electrical Engineering" },
  { name: "Snehal Gupta", age: 19, course: "Computer Science" },
];
const rowsPerPage = 10;
let currentPage = 1;
const tbody = document.getElementById("tbody");
const pageNo = document.getElementById("pageNo");

const totalPages = Math.ceil(users.length / rowsPerPage);

function renderTable(page) {
  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;

  const data = users.slice(start, end);
  let html = "";

  for (let row of data) {
    html += `
        <tr>
        <td>${row.name}</td>
        <td>${row.age}</td>
        <td>${row.course}</td>
        </tr>
        `;
  }
  tbody.innerHTML = "";
  tbody.innerHTML = html;
  pageNo.innerText = `page ${page} of ${totalPages}`;
}

function prev() {
  if (currentPage > 1) {
    currentPage--;
    renderTable(currentPage);
  }
}

function next() {
  if (currentPage < totalPages) {
    currentPage++;
    renderTable(currentPage);
  }
}

renderTable(1);
