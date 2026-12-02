# BeagleBone offline lock

These files are for the teacher USB only. Do not put them on student USB keys.

1. Create a separate teacher administrator account and test `sudo`.
2. Create a normal student account with no administrator access.
3. Copy this folder to the reference BeagleBone.
4. From the physical console or local USB connection, preview the change:

   ```sh
   sudo bash lock-beaglebone-offline.sh --teacher-user TEACHER --student-user STUDENT
   ```

5. Apply it only after the displayed accounts are correct:

   ```sh
   sudo bash lock-beaglebone-offline.sh --teacher-user TEACHER --student-user STUDENT --apply
   ```

6. Reboot and audit:

   ```sh
   sudo /usr/local/sbin/tej-offline-audit --student-user STUDENT
   ```

The lock allows only loopback and the standard BeagleBone USB gadget subnets
`192.168.7.0/24` on `usb0` and `192.168.6.0/24` on `usb1`. All other outbound
IPv4 and IPv6 traffic is rejected. Wi-Fi services are disabled and the radio is
blocked at every boot. The student is removed from administrator and network
groups and receives an explicit, validated sudo deny.

Keep `unlock-beaglebone-offline.sh` on the teacher USB. It removes the network
lock but deliberately does not restore any student's administrator membership
or remove the student sudo deny.
