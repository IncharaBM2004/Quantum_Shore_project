import time
import math
import matplotlib.pyplot as plt
import io
import base64
import numpy as np

def trial_division(n):
    """Factor n using trial division"""
    start_time = time.time()
    factors = []
    steps = []
    
    # Step 1: Check for divisibility by 2
    steps.append({
        'step': 'Check divisibility by 2',
        'result': f"Checking if {n} is divisible by 2"
    })
    
    while n % 2 == 0:
        factors.append(2)
        n //= 2
        steps.append({
            'step': 'Found factor 2',
            'result': f"2 is a factor, remaining number: {n}"
        })
    
    # Step 2: Check for divisibility by odd numbers starting from 3
    steps.append({
        'step': 'Check divisibility by odd numbers',
        'result': f"Checking odd numbers starting from 3"
    })
    
    i = 3
    while i * i <= n:
        while n % i == 0:
            factors.append(i)
            n //= i
            steps.append({
                'step': f"Found factor {i}",
                'result': f"{i} is a factor, remaining number: {n}"
            })
        i += 2
    
    # Step 3: If n is a prime number greater than 2
    if n > 2:
        factors.append(n)
        steps.append({
            'step': f"Remaining number {n} is prime",
            'result': f"Adding {n} to factors"
        })
    
    end_time = time.time()
    execution_time = end_time - start_time
    
    steps.append({
        'step': 'Factorization complete',
        'result': f"Factors of original number: {factors}"
    })
    
    return {
        'factors': factors,
        'execution_time': execution_time,
        'steps': steps
    }

def pollard_rho(n):
    """Factor n using Pollard's rho algorithm"""
    start_time = time.time()
    steps = []
    
    if n % 2 == 0:
        steps.append({
            'step': 'Check divisibility by 2',
            'result': f"{n} is divisible by 2"
        })
        end_time = time.time()
        return {
            'factors': [2, n // 2],
            'execution_time': end_time - start_time,
            'steps': steps
        }
    
    steps.append({
        'step': 'Initialize Pollard\'s rho',
        'result': f"Starting with x₀ = 2, y₀ = 2, d = 1"
    })
    
    def g(x):
        return (x * x + 1) % n
    
    x = 2
    y = 2
    d = 1
    
    iteration = 1
    while d == 1:
        x = g(x)
        y = g(g(y))
        d = math.gcd(abs(x - y), n)
        
        if iteration <= 5 or d > 1:
            steps.append({
                'step': f"Iteration {iteration}",
                'result': f"x = {x}, y = {y}, d = gcd(|x-y|, n) = {d}"
            })
        elif iteration == 6:
            steps.append({
                'step': f"Continuing iterations",
                'result': f"..."
            })
        
        iteration += 1
        
        # Prevent infinite loops
        if iteration > 1000:
            steps.append({
                'step': 'Algorithm timeout',
                'result': f"Exceeded maximum iterations"
            })
            end_time = time.time()
            return {
                'factors': ["Failed to factor using Pollard's rho"],
                'execution_time': end_time - start_time,
                'steps': steps
            }
    
    if d == n:
        steps.append({
            'step': 'No factor found',
            'result': f"Algorithm failed to find a non-trivial factor"
        })
        end_time = time.time()
        return {
            'factors': ["Failed to factor using Pollard's rho"],
            'execution_time': end_time - start_time,
            'steps': steps
        }
    else:
        steps.append({
            'step': 'Factor found',
            'result': f"Found factor: {d}"
        })
        end_time = time.time()
        return {
            'factors': [d, n // d],
            'execution_time': end_time - start_time,
            'steps': steps
        }

def visualize_classical_steps(steps):
    """Create a visual representation of classical factorization steps"""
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

def compare_classical_methods(n):
    """Compare different classical factorization methods"""
    # Trial division
    trial_result = trial_division(n)
    
    # Pollard's rho
    pollard_result = pollard_rho(n)
    
    # Create comparison visualization
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(12, 6))
    
    # Bar chart comparing execution times
    methods = ['Trial Division', "Pollard's Rho"]
    times = [trial_result['execution_time'], pollard_result['execution_time']]
    ax1.bar(methods, times, color=['#4472C4', '#ED7D31'])
    ax1.set_ylabel('Execution Time (seconds)')
    ax1.set_title('Classical Factorization Method Comparison')
    
    # Add a table with detailed results
    table_data = [
        ['Method', 'Factors', 'Time (s)'],
        ['Trial Division', ', '.join(map(str, trial_result['factors'])), f"{trial_result['execution_time']:.6f}"],
        ["Pollard's Rho", ', '.join(map(str, pollard_result['factors'])), f"{pollard_result['execution_time']:.6f}"]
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
        'trial_division': trial_result,
        'pollard_rho': pollard_result,
        'comparison_chart': img_str
    }

def time_complexity_comparison():
    """Create a visualization comparing time complexity of factorization methods"""
    fig, ax = plt.subplots(figsize=(10, 6))
    
    # Define the range of input sizes
    n_values = np.logspace(1, 6, 100)
    
    # Time complexity functions
    trial_division = np.sqrt(n_values)  # O(sqrt(n))
    pollard_rho = np.power(n_values, 0.25)  # O(n^(1/4))
    quantum_shor = np.log(n_values) ** 3  # O((log n)^3)
    
    # Scale for visualization
    scale_factor = 10000 / max(trial_division)
    trial_division *= scale_factor
    pollard_rho *= scale_factor * 0.5
    quantum_shor *= scale_factor * 0.1
    
    # Plot the time complexity curves
    ax.loglog(n_values, trial_division, label='Trial Division - O(√n)', linewidth=2)
    ax.loglog(n_values, pollard_rho, label="Pollard's Rho - O(n^(1/4))", linewidth=2)
    ax.loglog(n_values, quantum_shor, label="Shor's Algorithm - O((log n)^3)", linewidth=2)
    
    ax.set_xlabel('Number Size (bits)')
    ax.set_ylabel('Relative Time (log scale)')
    ax.set_title('Time Complexity Comparison of Factorization Methods')
    ax.legend()
    ax.grid(True, which="both", ls="-")
    
    # Add annotations
    ax.annotate('Classical methods become impractical\nfor large numbers', 
                xy=(1e5, trial_division[80]), 
                xytext=(1e4, trial_division[80]*2),
                arrowprops=dict(facecolor='black', shrink=0.05, width=1.5, headwidth=8))
    
    ax.annotate('Quantum advantage\nregion', 
                xy=(1e5, quantum_shor[80]), 
                xytext=(1e4, quantum_shor[80]/3),
                arrowprops=dict(facecolor='black', shrink=0.05, width=1.5, headwidth=8))
    
    plt.tight_layout()
    
    # Save the figure to a bytes buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', bbox_inches='tight')
    buf.seek(0)
    img_str = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return img_str