'''
Generally this problem can be cast to a program whose output is determined by n. 
If n is odd, the output is x; else it is 0.
'''
t = int(input("Enter t (number of test cases, 1 <= t <= 100): "))
if not (1 <= t <= 100):
    print("Error: t must be between 1 and 100.")
else:
    for i in range(1, t + 1):
        raw = input(f"Test case {i} — enter x and n (e.g. 3 5): ").strip()
        parts = raw.split()

        if len(parts) < 2:
            print()  # incomplete input: output a blank line
            continue

        try:
            x, n = int(parts[0]), int(parts[1])
            if not (1 <= x <= 10 and 1 <= n <= 10):
                print()  # out of range: output a blank line
                continue
        except ValueError:
            print()  # non-integer input: output a blank line
            continue

        print(x if n % 2 == 1 else 0)