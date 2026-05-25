'''
Impossibility: n must be divisible by 2 (since both 4 and 6 are even). Also, n=2 is impossible (can't make 2 from 4s and 6s). More precisely, n must be even and n ∉ {2}

If n is odd → impossible
If n=2 → impossible
If n is even: we need 4a + 6b = n. Divide by 2: 2a + 3b = n/2. This is solvable for non-negative integers unless n/2 = 1 (i.e., n=2).

Maximum crafts: Use as many Type A (4 units) as possible since they're smaller.

Maximize a+b subject to 4a+6b=n
Use all Type A if possible: if n%4==0, max = n/4
If n%4==2: need at least one Type B (6 units), leaving n-6 must be divisible by 4. So max = 1 + (n-6)/4, valid when n≥6.

Minimum crafts: Use as many Type B (6 units) as possible.

If n%6==0: min = n/6
If n%6==4: one Type A, rest Type B: min = 1 + (n-4)/6
If n%6==2: need two Type A (8 units)... wait, 4*2=8, 8%6=2. So min = 2 + (n-8)/6, valid when n≥8. But n=2 already caught above.
'''
def solve(n):
    if n % 2 != 0:
        return -1
    
    # Maximum: use as many type A (4) as possible
    if n % 4 == 0:
        max_crafts = n // 4
    elif n % 4 == 2:
        if n < 6:
            return -1
        max_crafts = 1 + (n - 6) // 4
    
    # Minimum: use as many type B (6) as possible
    if n % 6 == 0:
        min_crafts = n // 6
    elif n % 6 == 4:
        min_crafts = 1 + (n - 4) // 6
    elif n % 6 == 2:
        if n < 8:
            return -1
        min_crafts = 2 + (n - 8) // 6
    
    return min_crafts, max_crafts

# Prompt for number of test cases
while True:
    try:
        t = int(input("Please input the number of test cases (1 ≤ t ≤ 1000): "))
        if 1 <= t <= 1000:
            break
        else:
            print("  ✗ Out of range. Please enter a value between 1 and 1000.\n")
    except ValueError:
        print("  ✗ Invalid input. Please enter an integer.\n")

print()

# Prompt for each test case
results = []
for i in range(1, t + 1):
    while True:
        try:
            n = int(input(f"Test case {i} of {t} — enter one integer n (1 ≤ n ≤ 10¹⁸): "))
            if 1 <= n <= 10**18:
                break
            else:
                print("  ✗ Out of range. Please enter a value between 1 and 10¹⁸.\n")
        except ValueError:
            print("  ✗ Invalid input. Please enter an integer.\n")
    results.append(solve(n))

# Print all results
print("\n── Results ──")
for res in results:
    if res == -1:
        print(-1)
    else:
        print(res[0], res[1])