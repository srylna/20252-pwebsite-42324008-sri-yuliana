const Header = () => {
    return (
      <div className="flex flex-row justify-center">
        <div className="w-1/7">Logo</div>
        <div className="flex flex-row gap-12 w-5/7 justify-center">
        <div>Home</div>
        <div>Products</div>
        <div>Category</div>
        <div>About</div>
        <div>Contact Us</div>
      </div>
      <div className="w-1/7">Icons</div>
      </div>
    );
};

export default Header;
