## Watch values

Since: [0.14.0 (Oct 4, 2017)](https://github.com/xodio/xod/releases/tag/v0.14.0)

Direction: Board -> IDE

Format: `+XOD:tNow:nodeId:value\r\n`

  | name | type | description |
  |------|------|-------------|
  | tNow |integer | time when value was sent (in milliseconds since program start) |
  | nodeId | integer | id of a watch node |
  | value | string | stringified value |

Example: `+XOD:3781:5:3.141592\r\n`

## Tweak values

Since: [0.27.0 (Feb 8, 2019)](https://github.com/xodio/xod/releases/tag/v0.27.0)

Direction: IDE -> Board

Format: `+XOD:nodeId:value\r\n`

  | name | type | description |
  |------|------|-------------|
  | nodeId | integer | id of a tweak node |
  | value | any | value for the tweak node's output pin, generated code will know what type of value to expect |

Example: `+XOD:5:Hello there\r\n`

## Report errors

Since: [0.30.0 (Jul 17, 2019)](https://github.com/xodio/xod/releases/tag/v0.30.0)

Direction: Board -> IDE

Format: `+XOD_ERR:tNow:nodeId:errType\r\n`

  | name | type | description |
  |------|------|-------------|
  | tNow |integer | time when value was sent (in milliseconds since program start) |
  | nodeId | integer | id of a node which emitted error |
  | errorFlags | 8-bit integer | a mask where each bit represents an error for output |

## Add breakpoint (Pause execution before node...)

Since: ???

Direction: IDE -> Board

## Remove breakpoint

Since: ???

Direction: IDE -> Board


## Step forward

Since: ???

Direction: IDE -> Board

## Resume execution (until next breakpoint)

Since: ???

Direction: IDE -> Board

## Enable pausing on breakpoints

Since: ???

Direction: IDE -> Board

## Disable pausing on breakpoints

Since: ???

Direction: IDE -> Board