# Breaking RSA using Quantum Computing

## Project Overview
This project demonstrates how quantum computing, specifically Shor's algorithm, can break RSA encryption. It provides a visual and interactive way to understand the principles of RSA encryption, classical factorization methods, and quantum factorization using Shor's algorithm.

## Features
- RSA key generation, encryption, and decryption demonstration
- Classical factorization using trial division and Pollard's Rho algorithm
- Quantum factorization using a simulation of Shor's algorithm
- Visual comparison of classical vs. quantum factorization methods
- Step-by-step explanations of each algorithm
- Time complexity comparison
- Interactive visualizations and educational content

## Project Structure
- `app.py`: Flask backend server with API endpoints
- `shor.py`: Implementation of Shor's algorithm and quantum factorization
- `classical.py`: Implementation of classical factorization methods
- `requirements.txt`: Python dependencies
- `setup_frontend.bat`: Script to set up the React frontend
- `setup_frontend_structure.bat`: Script to organize frontend files
- `run.bat`: Script to build and run the entire application
- `frontend/`: React frontend application (created by setup scripts)

## Setup Instructions

### Prerequisites
- Python 3.8+ with pip
- Node.js and npm (for React frontend)
- Windows operating system (for .bat scripts)

### Quick Setup
For the easiest setup, simply run:
```
run.bat
```
This script will:
1. Check if the frontend exists, and if not, set it up
2. Build the React frontend
3. Start the Flask backend
4. Open the application in your default browser

### Manual Setup

#### Backend Setup
1. Install the required Python packages:
   ```
   pip install -r requirements.txt
   ```
2. Start the Flask server:
   ```
   python app.py
   ```

#### Frontend Setup
1. Run the frontend setup script:
   ```
   setup_frontend.bat
   ```
2. Set up the frontend structure:
   ```
   setup_frontend_structure.bat
   ```
3. Build the React application:
   ```
   cd frontend
   npm run build
   ```

## How It Works

### RSA Encryption
RSA is a public-key cryptosystem that relies on the computational difficulty of factoring large composite numbers. The security of RSA is based on the fact that while it's easy to multiply two large prime numbers, it's computationally difficult to factor the product back into its prime components using classical algorithms.

#### Key Generation
1. Choose two large prime numbers p and q
2. Compute n = p × q
3. Compute φ(n) = (p-1) × (q-1)
4. Choose e such that 1 < e < φ(n) and gcd(e, φ(n)) = 1
5. Compute d such that d × e ≡ 1 (mod φ(n))
6. Public key: (n, e), Private key: (n, d)

#### Encryption
For a message m, the ciphertext c is computed as: c = m^e mod n

#### Decryption
For a ciphertext c, the original message m is recovered as: m = c^d mod n

### Classical Factorization
Classical factorization methods have exponential time complexity, making them impractical for factoring large numbers used in RSA encryption.

#### Trial Division
- The simplest factorization method
- Checks divisibility by each integer from 2 up to √n
- Time complexity: O(√n)

#### Pollard's Rho Algorithm
- A probabilistic algorithm that can find factors more efficiently for some numbers
- Uses a cycle-finding technique
- Average time complexity: O(n^(1/4))

### Shor's Algorithm
Shor's algorithm is a quantum algorithm that can factor large numbers in polynomial time, which would break RSA encryption if implemented on a sufficiently powerful quantum computer.

#### Key Steps
1. Reduction to period finding: Factoring n is reduced to finding the period of f(x) = a^x mod n
2. Quantum superposition: Create a superposition of all possible inputs
3. Quantum function evaluation: Apply f(x) to the superposition
4. Quantum Fourier Transform: Find the period in the function
5. Classical post-processing: Use the period to find factors of n

#### Time Complexity
- Shor's algorithm: O((log n)^3)
- Classical algorithms: O(e^((log n)^(1/3) (log log n)^(2/3)))
- This exponential speedup is what makes quantum computing a threat to RSA

## Application Pages

### Home
Introduction to the project and overview of the different components.

### RSA Demo
Interactive demonstration of RSA key generation, encryption, and decryption.

### Classical Factorization
Demonstration of classical factorization methods with visualizations.

### Quantum Factorization
Simulation of Shor's algorithm with step-by-step explanation.

### Comparison
Side-by-side comparison of classical and quantum factorization methods.

### About
Information about the project, technologies used, and further learning resources.

## Technologies Used

### Backend
- Python 3.8+
- Flask - Web framework
- Qiskit - Quantum computing framework
- NumPy - Numerical computations
- Matplotlib - Visualization
- SymPy - Symbolic mathematics

### Frontend
- React - UI library
- React Bootstrap - UI components
- Chart.js - Data visualization
- Axios - API requests

## Limitations
- This is an educational simulation, not a full implementation of Shor's algorithm on a quantum computer
- The quantum simulation runs on classical hardware and doesn't provide the actual quantum speedup
- The demonstration works with small numbers, while real RSA uses numbers with hundreds of digits
- The time complexity comparison is theoretical and doesn't reflect actual running times on quantum hardware

## References
- Shor, P. W. (1997). Polynomial-time algorithms for prime factorization and discrete logarithms on a quantum computer. SIAM Journal on Computing, 26(5), 1484-1509.
- Nielsen, M. A., & Chuang, I. L. (2010). Quantum computation and quantum information. Cambridge University Press.
- Qiskit documentation: https://qiskit.org/documentation/
- IBM Quantum Experience: https://quantum-computing.ibm.com/
- NIST Post-Quantum Cryptography: https://csrc.nist.gov/projects/post-quantum-cryptography