set -e
C=/usr/share/arduino/hardware/arduino/avr; B=/home/claude/w/b; rm -rf $B; mkdir -p $B
F="-mmcu=atmega328p -DF_CPU=16000000L -DARDUINO=10819 -DARDUINO_AVR_UNO -DARDUINO_ARCH_AVR -Os -ffunction-sections -fdata-sections -flto -I$C/cores/arduino -I$C/variants/standard -I$C/libraries/EEPROM/src -w"
(echo '#include <Arduino.h>'; cat $1) > $B/s.cpp
for f in $C/cores/arduino/*.cpp $B/s.cpp; do avr-g++ $F -std=gnu++11 -fpermissive -fno-exceptions -fno-threadsafe-statics -c $f -o $B/$(basename $f).o; done
for f in $C/cores/arduino/*.c; do avr-gcc $F -c $f -o $B/$(basename $f).o; done
for f in $C/cores/arduino/*.S; do avr-gcc -mmcu=atmega328p -x assembler-with-cpp -I$C/cores/arduino -c $f -o $B/$(basename $f).o; done
avr-gcc -mmcu=atmega328p -Os -flto -Wl,--gc-sections $B/*.o -o $B/o.elf -lm
avr-objcopy -O ihex -R .eeprom $B/o.elf $2; avr-size $B/o.elf
