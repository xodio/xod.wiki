## Device node

Provide the very basic device descriptor with `xxx-device` node producing a custom-typed `DEV` output

## Action nodes

Create action nodes for various aspects of the device

## Action nodes are dumb

Do not place much magic behind action nodes. Offload throttling, checking, protection to other levels.

Provide straightforward `DO`/`DONE` pulses that just force the action execution

## Action nodes encourage daisy-chaining

For action nodes chain `DEV` to `DEV'`

## Mutexes are explicit

If an action is a long-running process provide `MUX` and `MUX'` pins to explicitly pass a mutex to lock

## Provide quickstart node

Create quickstart nodes for the most common usage scenarios with the simplest interface possible.

Decompose the device custom type to plain port and configuration parameter pins.

## Quickstart nodes control pin

If the function managed by a quickstart node is idempotent, use boolean `ACT` for control; otherwise, use pulse `UPD` bound to “Continuously”.

## Quickstart should throttle if necessary

If the hardware cannot execute an action reliably with an arbitrary rate, place `throttle` inside its quickstart node.