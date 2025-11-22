class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.innerHTML = `
            <style>
                footer {
                    background-color: #1f2937;
                    color: white;
                    padding: 3rem 1rem;
                }
                .footer-container {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                    gap: 2rem;
                }
                .footer-logo {
                    font-size: 1.5rem;
                    font-weight: bold;
                    color: white;
                    margin-bottom: 1rem;
                    display: inline-block;
                }
                .footer-links h3 {
                    font-size: 1.125rem;
                    font-weight: 600;
                    margin-bottom: 1rem;
                }
                .footer-links ul {
                    list-style: none;
                    padding: 0;
                }
                .footer-links li {
                    margin-bottom: 0.5rem;
                }
                .footer-links a {
                    color: #d1d5db;
                    text-decoration: none;
                    transition: color 0.3s;
                }
                .footer-links a:hover {
                    color: white;
                }
                .social-links {
                    display: flex;
                    gap: 1rem;
                    margin-top: 1rem;
                }
                .social-links a {
                    color: white;
                    transition: color 0.3s;
                }
                .social-links a:hover {
                    color: #a5b4fc;
                }
                .copyright {
                    text-align: center;
                    margin-top: 3rem;
                    padding-top: 1.5rem;
                    border-top: 1px solid #374151;
                    color: #9ca3af;
                }
            </style>
            <footer>
                <div class="footer-container">
                    <div class="footer-about">
                        <a href="index.html" class="footer-logo">Collins Clothing</a>
                        <p>Premium fashion for the modern individual. Quality clothing that tells your story.</p>
                        <div class="social-links">
                            <a href="#"><i data-feather="facebook"></i></a>
                            <a href="#"><i data-feather="instagram"></i></a>
                            <a href="#"><i data-feather="twitter"></i></a>
                        </div>
                    </div>
                    
                    <div class="footer-links">
                        <h3>Shop</h3>
                        <ul>
                            <li><a href="products.html?category=men">Men's Collection</a></li>
                            <li><a href="products.html?category=women">Women's Collection</a></li>
                            <li><a href="products.html?category=accessories">Accessories</a></li>
                            <li><a href="products.html">All Products</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-links">
                        <h3>Company</h3>
                        <ul>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="#">Our Story</a></li>
                            <li><a href="#">Sustainability</a></li>
                            <li><a href="#">Careers</a></li>
                        </ul>
                    </div>
                    
                    <div class="footer-links">
                        <h3>Help</h3>
                        <ul>
                            <li><a href="#">FAQs</a></li>
                            <li><a href="#">Shipping & Returns</a></li>
                            <li><a href="#">Size Guide</a></li>
                            <li><a href="#">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
                
                <div class="copyright">
                    <p>&copy; ${new Date().getFullYear()} Collins Clothing. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
}

customElements.define('custom-footer', CustomFooter);