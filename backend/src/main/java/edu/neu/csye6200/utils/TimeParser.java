package edu.neu.csye6200.utils;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeFormatterBuilder;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

public class TimeParser {

    public static Map<String, String> parseTime(String timeStr) {
        List<String> patterns = new ArrayList<>();

        // Add multiple patterns to handle different formats
        patterns.add("h:mm a");      // 12-hour format with AM/PM
        patterns.add("hh:mm a");     // 12-hour format with leading zero and AM/PM
        patterns.add("HH:mm");       // 24-hour format
        patterns.add("H:mm");        // 24-hour format with leading zero
        patterns.add("hh:mm");       // 12-hour format without AM/PM
        patterns.add("h:mm");        // 12-hour format without leading zero and AM/PM
        patterns.add("hh:mma");      // 12-hour format with AM/PM and trailing 'a'
        patterns.add("h:mma");       // 12-hour format without leading zero and trailing 'a'

        // Formatter for 12-hour clock output
        DateTimeFormatter outputFormatter = DateTimeFormatter.ofPattern("h:mm a");

        LocalTime parsedTime = parseTimeWithMultipleFormats(timeStr, patterns);
        if (parsedTime != null) {
            parsedTime.format(outputFormatter);
            Map<String, String> timeMap = new HashMap<>();
            timeMap.put("hour", String.format("%d", parsedTime.getHour()));
            timeMap.put("minute", String.format("%d", parsedTime.getMinute()));
            timeMap.put("ampm", timeStr.contains("AM") ? "AM" : "PM");
            return timeMap;
        }else{
            throw new IllegalArgumentException("Invalid time format: " + timeStr);
        }
    }

    private static LocalTime parseTimeWithMultipleFormats(String timeString, List<String> patterns) {
        for (String pattern : patterns) {
            try {
                DateTimeFormatter formatter = DateTimeFormatter.ofPattern(pattern);
                return LocalTime.parse(timeString, formatter);
            } catch (DateTimeParseException e) {
                // Ignore and try the next pattern
            }
        }
        return null; // Return null if none of the patterns match
    }
}