cmake_minimum_required(VERSION 3.18.1)

project("native_root_detection")

add_library(
    native_root_detection
    SHARED
    native_root_detection.cpp
)

target_link_libraries(
    native_root_detection
    log
)
