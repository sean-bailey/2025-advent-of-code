New day, new language. I'll do python this time. 


So we have a comma separated string of different "things" we need to consider.

We need to determine which of these things (IDs) are invalid. These are ID Ranges, so each range is separated by a comma and the range is two values separated by a dash (-).

To find the invalid IDs, we look for any ID which is made of some sequence of digits repeated twice.

11-22 has two invalid IDs, 11 and 22.
95-115 has one invalid ID, 99. ???
998-1012 has one invalid ID, 1010. ???
1188511880-1188511890 has one invalid ID, 1188511885.
222220-222224 has one invalid ID, 222222.
1698522-1698528 contains no invalid IDs.
446443-446449 has one invalid ID, 446446.
38593856-38593862 has one invalid ID, 38593859.

None of the numbers have leading zeroes; 0101 isn't an ID at all. (101 is a valid ID that you would ignore.)

Tiny mental shortcut

When you’re scanning ranges:

Only even digit-length numbers can be invalid.

For 2 digits: only 11,22,33,…,99

For 4 digits: 0101 is not allowed as an ID, but 1010, 1212, 7777, 9090, etc can be.

For 6 digits: 123123, 456456, etc.

right ok so we go through that entire range and find the id's which have the matching patterns, and conveniently enough it only affects even numbered ids, duh