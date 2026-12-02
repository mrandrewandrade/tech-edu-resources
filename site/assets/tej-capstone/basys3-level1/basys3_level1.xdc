## Digilent Basys 3 Level 1
## SW0 controls LED0.
## Pin locations are taken from Digilent's Basys-3-Master.xdc.

set_property -dict { PACKAGE_PIN V17 IOSTANDARD LVCMOS33 } [get_ports sw0]
set_property -dict { PACKAGE_PIN U16 IOSTANDARD LVCMOS33 } [get_ports led0]
