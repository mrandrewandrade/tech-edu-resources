"""Blink the BeagleBone Black onboard USR0 LED and restore its prior state."""

from __future__ import annotations

import argparse

from tej_platform.onboard_led import available_leds, blink_led


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--count", type=int, default=5, help="number of blinks")
    parser.add_argument(
        "--interval",
        type=float,
        default=0.5,
        help="seconds for each on or off interval",
    )
    args = parser.parse_args()

    matches = [name for name in available_leds() if name.lower().endswith("usr0")]
    if len(matches) != 1:
        print("Could not find exactly one onboard USR0 LED.")
        print("LED devices found:")
        for name in available_leds():
            print(f"  {name}")
        return 2

    name = matches[0]
    print(f"Using onboard LED: {name}")
    try:
        blink_led(name, count=args.count, interval_s=args.interval)
    except PermissionError:
        print("Permission denied. Do not add sudo. Show this message to the teacher.")
        return 2
    except (OSError, ValueError) as exc:
        print(f"LED test stopped: {exc}")
        return 2

    print("Done. The previous LED setting was restored.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
