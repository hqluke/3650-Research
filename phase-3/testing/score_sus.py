"""Score the SUS responses (Brooke, 1996) and print one row per participant."""
import csv
import statistics
import sys
from pathlib import Path


def sus(answers):
    # Odd items score answer - 1, even items 5 - answer, sum x 2.5.
    return 2.5 * sum(a - 1 if i % 2 == 0 else 5 - a for i, a in enumerate(answers))


assert sus([5, 1] * 5) == 100
assert sus([5] * 10) == 50  # straight-lining all 5s
assert sus([1, 5] * 5) == 0

path = Path(sys.argv[1] if len(sys.argv) > 1 else Path(__file__).with_name("sus_responses.csv"))
scores = []
for row in csv.reader(path.open()):
    if row[0] == "Timestamp":
        continue
    answers = [int(cell.split(" ")[0]) for cell in row[2:12]]
    scores.append(sus(answers))
    print(f"{row[1]},{' '.join(map(str, answers))},{sus(answers):g}")
print(f"mean {statistics.mean(scores):.1f}, SD {statistics.stdev(scores):.1f}")
