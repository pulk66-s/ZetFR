import "./home.page.css";

function AdminHomePage() {
  return (
    <div className="admin_home_parent">
      <div></div>
      <div className="admin_home_main_div">
        <h1>Admin Home Page</h1>
        <div className="admin_home_selector">
          <ul>
            <li>
              <a href="/admin/user">
                <button className="btn btn-info">User</button>
              </a>
            </li>
            <li>
              <a href="/admin/forum">
                <button className="btn btn-info">Forum</button>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default AdminHomePage;
