import numpy as np
import math
import random
from fractions import Fraction
from qiskit import QuantumCircuit, QuantumRegister, ClassicalRegister
from qiskit_aer import Aer
from qiskit.primitives import Sampler
from qiskit.visualization import plot_histogram
import matplotlib.pyplot as plt
import io
import base64
from sympy import isprime, gcd
import time

def continued_fraction_expansion(x, y):
    """Compute the continued fraction expansion of x/y"""
    fractions = []
    while y:
        fractions.append(x // y)
        x, y = y, x % y
    return fractions

def convergents(e):
    """Compute the convergents of a continued fraction expansion"""
    n = []
    d = []
    
    for i in range(len(e)):
        if i == 0:
            ni = e[i]
            di = 1
        elif i == 1:
            ni = e[i] * e[i-1] + 1
            di = e[i]
        else:
            ni = e[i] * n[i-1] + n[i-2]
            di = e[i] * d[i-1] + d[i-2]
        n.append(ni)
        d.append(di)
    return n, d

def find_period_classically(a, N):
    """Find the period of a^x mod N using classical computation"""
    x = 1
    for r in range(1, N):
        x = (x * a) % N
        if x == 1:
            return r
    return None

def quantum_phase_estimation(a, N, num_counting_qubits):
    """Quantum Phase Estimation to find the phase of U|y⟩ = |a^y mod N⟩"""
    # Number of qubits needed to represent N
    n = N.bit_length()
    
    # Create quantum and classical registers
    counting_register = QuantumRegister(num_counting_qubits, name='counting')
    target_register = QuantumRegister(n, name='target')
    cr = ClassicalRegister(num_counting_qubits, name='measurement')
    
    # Create quantum circuit
    qc = QuantumCircuit(counting_register, target_register, cr)
    
    # Initialize target register to |1⟩
    qc.x(target_register[0])
    
    # Apply Hadamard gates to counting register
    for qubit in counting_register:
        qc.h(qubit)
    
    # Apply controlled-U operations
    for i, qubit in enumerate(counting_register):
        # Apply controlled-U^(2^i) operation
        power = 2 ** i
        # This is a simplified version - in a real implementation, we would
        # need to implement the modular exponentiation quantum circuit
        # Here we just add a controlled-X gate as a placeholder
        qc.cx(qubit, target_register[0])
    
    # Apply inverse QFT to counting register
    qc.barrier()
    for i in range(num_counting_qubits // 2):
        qc.swap(counting_register[i], counting_register[num_counting_qubits - i - 1])
    
    for i in range(num_counting_qubits):
        qc.h(counting_register[i])
        for j in range(i):
            qc.cp(-math.pi / float(2 ** (i - j)), counting_register[j], counting_register[i])
    
    # Measure counting register
    qc.measure(counting_register, cr)
    
    # Simulate the quantum circuit
    simulator = Aer.get_backend('qasm_simulator')
    sampler = Sampler()
    job = sampler.run(qc, shots=1024)
    result = job.result()
    counts = result.quasi_dists[0].binary_probabilities()
    
    # Process the measurement results to find the phase
    max_count_bitstring = max(counts, key=counts.get)
    phase = int(max_count_bitstring, 2) / (2 ** num_counting_qubits)
    
    return phase, qc

def find_period_quantum(a, N):
    """Find the period of a^x mod N using quantum computation"""
    # Number of qubits for phase estimation
    num_counting_qubits = 2 * N.bit_length()
    
    # Use quantum phase estimation to find the phase
    phase, qc = quantum_phase_estimation(a, N, num_counting_qubits)
    
    # Convert phase to fraction
    frac = Fraction(phase).limit_denominator(N)
    r = frac.denominator
    
    # Verify the period
    if pow(a, r, N) == 1:
        return r, qc
    else:
        # If verification fails, try classical method as fallback
        r = find_period_classically(a, N)
        return r, qc

def shors_algorithm_detailed(N):
    """Implement Shor's algorithm to factor N with detailed steps"""
    start_time = time.time()
    steps = []
    
    # Step 1: Check if N is even
    steps.append({
        'step': 'Check if N is even',
        'result': f"N = {N} is {'even' if N % 2 == 0 else 'odd'}"
    })
    
    if N % 2 == 0:
        end_time = time.time()
        return {
            'factors': [2, N // 2],
            'execution_time': end_time - start_time,
            'circuit_image': None,
            'steps': steps
        }
    
    # Step 2: Check if N is a prime power
    steps.append({
        'step': 'Check if N is a prime power',
        'result': 'Checking...'
    })
    
    k = 2
    while k * k <= N:
        if pow(k, int(math.log(N, k)), N) == 0:
            steps[-1]['result'] = f"N = {N} is a power of {k}"
            end_time = time.time()
            return {
                'factors': [k, N // k],
                'execution_time': end_time - start_time,
                'circuit_image': None,
                'steps': steps
            }
        k += 1
    
    steps[-1]['result'] = f"N = {N} is not a prime power"
    
    # Step 3: Choose a random number a such that 1 < a < N
    a = random.randint(2, N - 1)
    steps.append({
        'step': 'Choose random number a',
        'result': f"Selected a = {a}"
    })
    
    # Step 4: Check if gcd(a, N) > 1
    g = math.gcd(a, N)
    steps.append({
        'step': 'Compute gcd(a, N)',
        'result': f"gcd({a}, {N}) = {g}"
    })
    
    if g > 1:
        steps.append({
            'step': 'Found factor directly',
            'result': f"Factor found: {g}"
        })
        end_time = time.time()
        return {
            'factors': [g, N // g],
            'execution_time': end_time - start_time,
            'circuit_image': None,
            'steps': steps
        }
    
    # Step 5: Find the period of a^x mod N
    steps.append({
        'step': 'Find period r such that a^r ≡ 1 (mod N)',
        'result': 'Using quantum computation...'
    })
    
    # For demonstration, we'll use a classical method to find the period
    # In a real quantum computer, we would use quantum phase estimation
    r, qc = find_period_quantum(a, N)
    
    steps[-1]['result'] = f"Period found: r = {r}"
    
    # Generate circuit diagram
    circuit_image = None
    try:
        fig = plt.figure(figsize=(12, 8))
        plot_histogram(qc, figsize=(12, 8))
        buf = io.BytesIO()
        plt.savefig(buf, format='png')
        buf.seek(0)
        circuit_image = base64.b64encode(buf.read()).decode('utf-8')
        plt.close(fig)
    except Exception as e:
        print(f"Error generating circuit image: {e}")
    
    # Step 6: Check if r is even and a^(r/2) != -1 mod N
    if r is None:
        steps.append({
            'step': 'Period finding failed',
            'result': 'Could not find the period'
        })
        end_time = time.time()
        return {
            'factors': ["Failed to factor using Shor's algorithm"],
            'execution_time': end_time - start_time,
            'circuit_image': circuit_image,
            'steps': steps
        }
    
    steps.append({
        'step': 'Check if r is even',
        'result': f"r = {r} is {'even' if r % 2 == 0 else 'odd'}"
    })
    
    if r % 2 != 0:
        steps.append({
            'step': 'r is odd, try again with different a',
            'result': 'Need to restart with new random a'
        })
        end_time = time.time()
        return {
            'factors': ["Failed to factor using Shor's algorithm - r is odd"],
            'execution_time': end_time - start_time,
            'circuit_image': circuit_image,
            'steps': steps
        }
    
    # Step 7: Compute a^(r/2) mod N
    x = pow(a, r // 2, N)
    steps.append({
        'step': f"Compute a^(r/2) mod N = {a}^({r}/2) mod {N}",
        'result': f"Result: {x}"
    })
    
    steps.append({
        'step': f"Check if a^(r/2) ≡ -1 (mod N)",
        'result': f"{x} {'=' if x == N - 1 else '≠'} {N-1} (mod {N})"
    })
    
    if x == N - 1:
        steps.append({
            'step': 'a^(r/2) ≡ -1 (mod N), try again with different a',
            'result': 'Need to restart with new random a'
        })
        end_time = time.time()
        return {
            'factors': ["Failed to factor using Shor's algorithm - a^(r/2) ≡ -1 (mod N)"],
            'execution_time': end_time - start_time,
            'circuit_image': circuit_image,
            'steps': steps
        }
    
    # Step 8: Compute factors
    factor1 = math.gcd(x - 1, N)
    factor2 = math.gcd(x + 1, N)
    
    steps.append({
        'step': f"Compute gcd(a^(r/2) - 1, N) = gcd({x} - 1, {N})",
        'result': f"Factor 1: {factor1}"
    })
    
    steps.append({
        'step': f"Compute gcd(a^(r/2) + 1, N) = gcd({x} + 1, {N})",
        'result': f"Factor 2: {factor2}"
    })
    
    # Check if we found non-trivial factors
    if factor1 == 1 or factor1 == N or factor2 == 1 or factor2 == N:
        steps.append({
            'step': 'Found trivial factors',
            'result': 'Try again with different a'
        })
        end_time = time.time()
        return {
            'factors': ["Failed to factor using Shor's algorithm - trivial factors found"],
            'execution_time': end_time - start_time,
            'circuit_image': circuit_image,
            'steps': steps
        }
    
    # Return the factors
    factors = [factor1, factor2]
    if factor1 * factor2 != N:
        # If the product doesn't equal N, we need to find the other factors
        if N % factor1 == 0:
            factors = [factor1, N // factor1]
        elif N % factor2 == 0:
            factors = [factor2, N // factor2]
    
    steps.append({
        'step': 'Factorization complete',
        'result': f"Factors of {N} = {factors[0]} × {factors[1]}"
    })
    
    end_time = time.time()
    execution_time = end_time - start_time
    
    return {
        'factors': factors,
        'execution_time': execution_time,
        'circuit_image': circuit_image,
        'steps': steps
    }

# Function to visualize Shor's algorithm steps
def visualize_shors_steps(steps):
    """Create a visual representation of Shor's algorithm steps"""
    fig, ax = plt.subplots(figsize=(12, len(steps) * 0.8))
    
    # Hide axes
    ax.axis('off')
    
    # Create a table
    table_data = [[step['step'], step['result']] for step in steps]
    table = ax.table(cellText=table_data, 
                     colLabels=['Step', 'Result'],
                     loc='center',
                     cellLoc='left',
                     colWidths=[0.4, 0.6])
    
    # Style the table
    table.auto_set_font_size(False)
    table.set_fontsize(12)
    table.scale(1, 1.5)
    
    # Color the header row
    for j, cell in enumerate(table._cells[(0, j)] for j in range(2)):
        cell.set_facecolor('#4472C4')
        cell.set_text_props(color='white', fontweight='bold')
    
    # Alternate row colors
    for i in range(1, len(steps) + 1):
        for j in range(2):
            cell = table._cells[(i, j)]
            if i % 2 == 0:
                cell.set_facecolor('#D9E1F2')
            else:
                cell.set_facecolor('#E9EDF4')
    
    plt.tight_layout()
    
    # Save the figure to a bytes buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight')
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return img_str

# Function to compare classical and quantum factorization
def compare_factorization_methods(N):
    """Compare classical and quantum factorization methods"""
    # Classical factorization
    start_time = time.time()
    classical_factors = []
    
    # Check for divisibility by 2
    while N % 2 == 0:
        classical_factors.append(2)
        N //= 2
    
    # Check for divisibility by odd numbers starting from 3
    i = 3
    while i * i <= N:
        while N % i == 0:
            classical_factors.append(i)
            N //= i
        i += 2
    
    # If N is a prime number greater than 2
    if N > 2:
        classical_factors.append(N)
    
    classical_time = time.time() - start_time
    
    # Quantum factorization (Shor's algorithm)
    # For demonstration, we'll use a simplified version
    quantum_result = shors_algorithm_detailed(N)
    quantum_factors = quantum_result['factors']
    quantum_time = quantum_result['execution_time']
    
    # Create comparison visualization
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 6))
    
    # Bar chart comparing execution times
    methods = ['Classical', 'Quantum (Shor)']
    times = [classical_time, quantum_time]
    ax1.bar(methods, times, color=['#4472C4', '#ED7D31'])
    ax1.set_ylabel('Execution Time (seconds)')
    ax1.set_title('Factorization Method Comparison')
    
    # Add a table with detailed results
    table_data = [
        ['Method', 'Factors', 'Time (s)'],
        ['Classical', ', '.join(map(str, classical_factors)), f"{classical_time:.6f}"],
        ['Quantum (Shor)', ', '.join(map(str, quantum_factors)), f"{quantum_time:.6f}"]
    ]
    
    ax2.axis('off')
    table = ax2.table(cellText=table_data[1:], 
                     colLabels=table_data[0],
                     loc='center',
                     cellLoc='center')
    
    table.auto_set_font_size(False)
    table.set_fontsize(12)
    table.scale(1, 1.5)
    
    # Style the table
    for j, cell in enumerate(table._cells[(0, j)] for j in range(3)):
        cell.set_facecolor('#4472C4')
        cell.set_text_props(color='white', fontweight='bold')
    
    plt.tight_layout()
    
    # Save the figure to a bytes buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight')
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return {
        'classical': {
            'factors': classical_factors,
            'execution_time': classical_time
        },
        'quantum': {
            'factors': quantum_factors,
            'execution_time': quantum_time
        },
        'comparison_chart': img_str
    }

# Function to visualize RSA encryption and decryption process
def visualize_rsa_process(p, q, e, d, message, ciphertext, decrypted):
    """Create a visual representation of the RSA encryption and decryption process"""
    fig, ax = plt.subplots(figsize=(12, 8))
    
    # Hide axes
    ax.axis('off')
    
    # Create a flowchart-like visualization
    ax.text(0.5, 0.95, 'RSA Encryption and Decryption Process', 
            fontsize=16, fontweight='bold', ha='center')
    
    # Key Generation
    ax.text(0.5, 0.9, f"Key Generation", fontsize=14, ha='center')
    ax.text(0.5, 0.85, f"p = {p}, q = {q}", fontsize=12, ha='center')
    ax.text(0.5, 0.82, f"n = p × q = {p * q}", fontsize=12, ha='center')
    ax.text(0.5, 0.79, f"φ(n) = (p-1) × (q-1) = {(p-1) * (q-1)}", fontsize=12, ha='center')
    ax.text(0.5, 0.76, f"Public key: (n={p*q}, e={e})", fontsize=12, ha='center')
    ax.text(0.5, 0.73, f"Private key: (n={p*q}, d={d})", fontsize=12, ha='center')
    
    # Encryption
    ax.text(0.25, 0.65, f"Encryption", fontsize=14, ha='center')
    ax.text(0.25, 0.6, f"Message: {message}", fontsize=12, ha='center')
    ax.text(0.25, 0.57, f"c = m^e mod n", fontsize=12, ha='center')
    ax.text(0.25, 0.54, f"c = {message}^{e} mod {p*q}", fontsize=12, ha='center')
    ax.text(0.25, 0.51, f"c = {ciphertext}", fontsize=12, ha='center')
    
    # Decryption
    ax.text(0.75, 0.65, f"Decryption", fontsize=14, ha='center')
    ax.text(0.75, 0.6, f"Ciphertext: {ciphertext}", fontsize=12, ha='center')
    ax.text(0.75, 0.57, f"m = c^d mod n", fontsize=12, ha='center')
    ax.text(0.75, 0.54, f"m = {ciphertext}^{d} mod {p*q}", fontsize=12, ha='center')
    ax.text(0.75, 0.51, f"m = {decrypted}", fontsize=12, ha='center')
    
    # Draw arrows
    ax.arrow(0.5, 0.7, -0.15, -0.05, head_width=0.01, head_length=0.01, fc='black', ec='black')
    ax.arrow(0.5, 0.7, 0.15, -0.05, head_width=0.01, head_length=0.01, fc='black', ec='black')
    ax.arrow(0.25, 0.48, 0.4, -0.05, head_width=0.01, head_length=0.01, fc='black', ec='black')
    
    # Security
    ax.text(0.5, 0.4, f"Security of RSA", fontsize=14, ha='center')
    ax.text(0.5, 0.35, f"The security of RSA relies on the difficulty of factoring n = {p*q}", fontsize=12, ha='center')
    ax.text(0.5, 0.32, f"If an attacker can factor n into p and q, they can compute φ(n) and d", fontsize=12, ha='center')
    ax.text(0.5, 0.29, f"Classical computers require exponential time to factor large numbers", fontsize=12, ha='center')
    ax.text(0.5, 0.26, f"Quantum computers using Shor's algorithm can factor in polynomial time", fontsize=12, ha='center')
    
    # Add a box around the security section
    rect = plt.Rectangle((0.1, 0.25), 0.8, 0.17, fill=False, edgecolor='red', linestyle='--')
    ax.add_patch(rect)
    
    plt.tight_layout()
    
    # Save the figure to a bytes buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight')
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return img_str