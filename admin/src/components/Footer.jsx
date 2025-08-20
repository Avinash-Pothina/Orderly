const Footer = () => {
  return (
    <footer className="bg-transparent text-gray-700 text-xl py-4 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; copyright {new Date().getFullYear()} Orderly Admin. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;