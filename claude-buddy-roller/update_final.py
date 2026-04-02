import json
import os

config_path = os.path.expanduser("~/.claude.json")

with open(config_path, 'r', encoding='utf-8') as f:
    config = json.load(f)

config['userID'] = 'dab51837d1941a5bbd0c9bba784acb8df3cfe95b75f55d0ba2de335458a818c0'

if 'companion' in config:
    del config['companion']
    print("Removed 'companion' field")

with open(config_path, 'w', encoding='utf-8') as f:
    json.dump(config, f, indent=2, ensure_ascii=False)

print(f"Updated userID to: {config['userID']}")
print("\nNow restart Claude Code and run /buddy")
