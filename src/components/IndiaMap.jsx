import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate, useInView } from 'framer-motion';

// ==========================================
// 1. DATA: State Information & SVG Paths
// ==========================================
const statesData = [
  {
    id: "UP",
    name: "Uttar Pradesh",
    landmark: "Taj Mahal & Kashi Vishwanath",
    population: "240+ Million",
    culture: "Heartland of diverse traditions, Kathak dance, and classical music.",
    personalities: "Lal Bahadur Shastri, Kabir, Rani Lakshmibai",
  },
  {
    id: "MH",
    name: "Maharashtra",
    landmark: "Gateway of India & Ajanta Caves",
    population: "112+ Million",
    culture: "Rich Maratha history, Lavani dance, and the hub of Bollywood.",
    personalities: "Chhatrapati Shivaji Maharaj, B.R. Ambedkar",
  },
  {
    id: "TN",
    name: "Tamil Nadu",
    landmark: "Meenakshi Temple & Brihadeeswarar Temple",
    population: "72+ Million",
    culture: "Ancient Sangam literature, Bharatanatyam, and Carnatic music.",
    personalities: "A.P.J. Abdul Kalam, C.V. Raman",
  }
];

const indiaPath = "M 197.8 7.3 C 196.5 9 194.2 12 192.7 14 C 187.3 21.2 186 23.3 186 24.8 C 186 26.5 181.7 34.3 178 39.4 L 173 47.3 L 175.7 48.4 C 178.6 49.6 179 50 178 51.5 C 177.5 52.3 177 54.4 177 56.1 L 177 59.2 L 180.2 60 C 183.9 61 184 61.2 182.2 64 C 181.1 65.7 180 67.5 179.9 68 C 179 70.3 177.3 71.3 174 71.3 C 172.1 71.3 170.3 72.1 169.2 73.4 L 167 76 L 160.7 76 C 153.9 76 153.1 76.2 149.7 78.4 C 146.4 80.6 142.1 82.3 138 83 C 132.8 83.8 131 84.5 128.5 87 C 126.7 88.8 123.8 91 122.2 92 C 119.5 93.6 119.2 94.2 119 98 C 118.8 101.4 118 102.5 114.7 104 C 110.8 105.7 109 108 109 111.4 C 109 113.6 109.8 115 111.7 116.3 C 113.2 117.2 114.5 119 114.5 120.2 C 114.5 122.3 113.6 123 110.4 123 C 107.5 123 105.4 124 102.6 126.8 C 100.2 129.2 99.8 129.8 99.8 131 C 99.8 132.6 98.7 134 96 136 C 92.5 138.5 91 141.2 91 144.9 L 91 148 L 88.5 148 C 85.3 148 83.4 150.3 80.5 157.9 C 78.4 163.1 77 165.7 75.3 167.3 C 74 168.6 72 170 70.8 170 C 69.7 170 68 171.3 67 173 C 65.5 175.4 64.7 175.7 61 175 C 57.2 174.3 56 174.6 52 177.3 L 48.3 179.8 L 47 185 C 46 188.7 44.5 190.8 42 192 L 38 194 L 38 197 C 38 199.1 36.7 202.8 35 205 L 32 209.2 L 32 212 L 32 214.8 L 35.8 217.6 L 39.5 220.5 L 39.5 223.7 C 39.5 225.6 38.3 228.3 36.8 229.8 C 34.6 231.9 34 233.1 34 235.3 C 34 237.1 34.8 239.5 35.8 240.7 C 37 242 38 244.4 38 246 C 38 248.8 40.5 254.4 43 257 C 44.8 258.8 46 261 46 262 C 46 264.4 51.5 272.7 53 272.7 C 53.7 272.7 55 272.2 55.8 271.6 C 56.7 271 58.7 270 60.3 269.4 C 63.1 268.4 63.8 268.4 68.3 270.3 C 71.3 271.6 74 273.6 74.2 275 C 74.5 276.5 75 277 75.7 277 C 76.5 277 78.6 278.3 80.3 280 C 82.2 281.8 84.7 283.4 86.4 284.1 C 88 284.7 89 285.8 89 287.1 C 89 288.7 89.8 289.4 92 289.8 C 96.6 290.7 97.4 292.8 94.6 296 C 93 297.8 91 300 90 300.8 L 88.3 302.4 L 88.3 305.2 C 88.3 307.3 87.7 308.7 86 310 C 83.5 311.9 83 313.3 83 318 C 83 322.2 82.2 323.5 77 325.2 C 73.1 326.5 73 326.7 73 329 C 73 331 72.2 333 70 336 L 67 339.8 L 67 345 C 67 347.8 66 352.5 65 355 C 63.6 358.4 63 361.3 63.4 363 C 64.2 366 66 374 66 375 L 66 376.5 L 62.5 376.5 C 58.6 376.5 58 377 56 381 L 54.4 384 L 59.2 384 L 64 384 L 64.8 387.5 C 65.5 390.6 68 393.7 71 395 C 73 395.8 74 397.6 74 399.7 C 74 402.7 74.6 403.4 78 404.2 C 80.3 404.7 81 405.5 81 407.5 C 81 409.2 81.7 410.5 83 411.2 C 84.5 412 85 413.4 85 415.4 C 85 417.8 85.5 418.5 87.7 420 L 90.4 421.7 L 90.4 425 C 90.4 427.7 91 428.8 93 430.2 C 95 431.5 96 433 96 434 C 96 434.8 97.4 437.3 99 439.5 C 101 442.2 101.8 444 101.8 445 C 101.8 446 102.7 447.8 103.8 449 C 105.8 451.2 108.4 459.7 109.8 468 C 111 475.2 112 477.5 114.7 481 C 116.5 483.4 118 486 118 486.6 C 118 487.3 118.8 488.7 120 489.8 C 121.7 491.5 122 492.2 122 495 C 122 497.6 122.6 499 123.8 500 C 125 501 125.8 503 125.8 505 C 125.8 508.4 126.5 509.6 130 511.4 C 132.3 512.6 134 514.4 134 515.6 C 134 517 135 519 136.6 521 C 138 523 138.7 525.2 138.2 527 L 137.4 530 L 140.2 531 C 142.7 531.8 143.2 532.4 144.4 535 C 145.4 537 146.5 538.7 147.2 538.7 C 148 538.7 148.6 540.3 148.6 542.4 C 148.6 546 150.3 550.8 152.2 553 C 153.4 554.4 154.2 556.3 154.2 557.4 C 154.2 558.5 155 560.7 156.2 562.3 L 158.4 565.2 L 157.4 568.6 L 156.4 572 L 159.2 574.6 C 160.7 576.1 162 578.4 162 579.8 C 162 581 162.6 582 163.4 582 C 164.2 582 164.5 583.5 164 585 C 163 588 163.8 588.5 167 587 L 170.2 585.5 L 173 588 C 175.7 590.3 176.3 590.3 177.3 588.3 C 177.8 587 179.3 585.8 180.5 585.8 C 182 585.8 183.3 585 184.2 583.4 L 185.7 580.6 L 187.7 581 C 189 581.3 190.4 580.8 190.8 580 C 191.4 579 193 578.5 195 578.5 L 198.3 578.5 L 199.6 575 L 201 571.4 L 204.5 569 L 208 566.5 L 208.5 563.8 C 209 561 210.4 558.7 212.7 557.3 C 215.3 555.7 215.6 555.2 215.2 552 L 214.7 549 L 217.4 547.4 L 220 545.7 L 220 542.4 C 220 540.5 220.7 538.5 221.7 538 C 222.7 537.4 223 536 222.6 534.6 C 222 533 222.8 531.7 225 530.7 L 227.8 529.3 L 228.6 525.7 C 229 523.5 230 521.8 231.2 521.8 C 232.3 521.8 233.2 519.8 233.2 517 C 233.2 512.6 234 511.4 238.4 509.7 C 241 508.7 243.2 507 244 505.7 C 244.7 504.2 246.3 503 247.7 503 C 249.2 503 250 502 250 500 C 250 497.6 250.7 496.7 252.7 495 C 255.6 492.6 256 491.5 255.4 487 L 254.8 482 L 257.4 479 L 260 476 L 262.8 476 L 265.8 476 L 267.4 473 L 269 470 L 272 470 C 274.5 470 275.2 469.5 277 466 L 279.4 461.3 L 282.7 460 C 285.5 459 286.2 458 286.6 454.4 C 286.8 451.8 287.5 450.4 288.6 450.4 C 289.7 450.4 290 449 289.6 446 C 289 442.2 289.4 441 292 438 L 294.6 435.3 L 294.6 432 L 294.6 428.7 L 298.5 425 C 300.7 423 302.2 420.5 302 419.6 C 301.7 418.7 302 417.8 302.6 417.6 C 303.4 417.3 303.6 415.5 303 413 C 302 408.8 302 408.8 305 407.3 L 307.7 406.2 L 307.7 403 C 307.7 400.3 308.2 398.8 309.2 398.8 C 310.2 398.8 311 397 311.2 394.5 L 311.6 390 L 313.8 388 L 316.2 386 L 316.2 381 L 316.2 376 L 318.5 373 C 320 371 321.4 368.5 321.8 367.6 C 322.2 366.7 323.5 365 325 364 C 326.5 363 327.3 361.3 327.2 360 C 327 358 327.6 357.2 329 357.2 C 330.4 357.2 331 356.5 331 354.5 C 331 352.6 331.6 351.4 332.8 350.5 L 335 348.8 L 335 344 C 335 340.5 335.5 339 337.2 337.8 C 338.5 337 340 335 340 333.6 C 340 332.2 341 330 342.3 328.7 C 344.2 326.7 344.3 326 343 325 C 342 324.2 341.3 322.5 341.3 321.2 C 341.3 320 342.2 318 343.3 317 C 344.4 316 345 314 344.7 312.4 L 344 309.7 L 347.5 306 L 351 302 L 352 299.4 C 352.5 298 354.2 296.5 355.8 296.2 C 358.5 295.6 358.7 295 357 292 C 356 290 355.5 287.4 355.8 286 L 356.5 283.4 L 359 281 L 361.6 278.7 L 361.8 275.6 C 362 273.8 362.5 272.2 363 272 C 363.6 271.7 363.6 270.8 363 270 L 362 268.4 L 364.5 267 C 366 266 368 264.8 369 264 C 370 263.3 371.4 261 372.2 258.8 L 373.6 255 L 375.8 253 C 377.7 251.3 378 250.7 377.3 249.7 C 376.6 248.8 376.8 247.3 378 245 C 379.7 242 379.8 241 378.4 239.5 L 377 238 L 379 235 L 381 232 L 381 228.6 C 381 226.7 381.7 225 382.7 225 C 383.7 225 384.6 223.7 384.7 222.2 C 385 220 385.5 219.7 387 220 C 388 220.4 391 219.7 393 218.4 L 396.7 216 C 397 217 398.2 217.4 400.3 217 C 404 216 405.5 216.5 407.5 219.4 C 409.8 222.7 410.5 223 416.7 223 L 423 223 L 425 224.7 C 426 225.8 428.5 227 430.2 227.5 L 433.4 228.6 L 434.6 232 L 435.8 235.4 L 438.4 235.7 C 441.7 236 443.3 237.4 444 240.2 C 444.6 242.4 445 242.7 448 243 C 452 243.6 454 246.3 454.5 251.6 C 454.8 255 455.3 256.4 457.2 259 C 459 261 460.7 264.4 461 266 C 461.3 267.3 462.4 269 463.4 269.7 C 464.7 270.6 465 272 464.7 274 C 464.4 275.6 465 277 466.4 278 L 468.7 279.7 L 468.4 282.7 C 468.3 285 469 286.7 471.2 288.7 C 473.4 290.7 474 292 473.6 294 C 473.3 295.6 473.6 297 474.3 297 L 475.4 297 L 475.4 299 C 475.4 300.5 476.3 303 477.5 304 C 478.7 305.2 479.7 307.7 479.7 309.5 L 479.7 312.6 L 477.2 314.5 C 475 316.3 474 319.4 474.3 324 L 474.7 329 L 472.4 330 L 470 331 L 468.4 328.5 L 466.8 326 L 464 326 L 461.2 326 L 459.7 328.2 C 458 330.4 456 331.4 452.5 331.7 C 449.6 332 448 333 446 336 C 444 338.7 443.7 339 443.2 338.4 C 442.7 338 440.7 338.6 438.4 340 L 434 342.3 L 434 344 C 434 345.5 433.4 346 431.5 346 C 430 346 428.8 347 428 348.6 C 427 350.5 425.5 351.4 423.8 351 C 422.3 350.8 421 351.4 421 352.5 C 421 353.4 420.2 354 419 354 L 417 354 L 417 357 L 417 360 L 414.7 360 C 411.3 360 411 360.3 410.6 363.6 C 410.2 366.5 409 369.3 408 370 C 406 371.3 406.8 375 409.6 377 C 411.3 378.3 411.4 378.8 410.6 381 L 409.5 383.6 L 412.3 384.8 L 415 386 L 416.7 384 C 418.5 382 419.6 381.7 423 382.4 L 427 383.5 L 428 386.6 C 429 389 429 389.2 425 391 L 421 392.6 L 418.4 391.3 C 415.5 389.8 414 390 413.6 391.8 C 413.3 393 412 393.5 410 393 C 406.8 392.3 405.5 393.2 405.2 396 C 405 398 404.2 399 402.6 399 C 401 399 400 399.7 400 401 C 400 402 399.4 403 398.5 403 C 397.6 403 396.7 404.3 396.3 406 L 395.7 409 L 393 409.6 C 390.8 410 388.7 411 388 412 L 387 413.5 L 389.7 415 C 393.3 417.2 394 418.4 392 420 L 390.2 421.4 L 389 419 L 387.8 416.6 L 384.4 417 C 381 417.4 380 418 378.4 421 L 377 424 L 377 427 C 377 428.6 376.5 430 375.8 430 C 375.2 430 374.3 430.7 373.8 431.5 C 373 432.5 372 433 371 433 L 369 433 L 367.6 430.3 C 366.8 428.8 365 427.7 363.5 427.7 C 360.8 427.7 360 427 358 423 L 356 419.4 L 352.5 420.2 L 349 421 C 349 422 349 422 353 423 L 357 424 L 357 426 L 357 428 L 354 430.6 C 352.3 432 350.3 433.8 349.5 434.6 C 348 436.3 346 441.4 345.5 444.6 C 345.2 447 344 449.2 342.3 449.2 C 340 449.2 339 451.6 339.6 456 C 340 458.7 339.3 460.5 338 461 L 335.7 461.7 L 333.6 459 C 331 455.5 330.4 455 330.4 457.3 C 330.4 459.7 331.4 461.2 334.3 463 L 337.3 464.7 L 338 468 L 338.8 471.2 L 336.5 474 L 334.3 476.6 L 330.6 476 C 326.5 475.2 325 476.5 325 480 C 325 482 324 483 322.3 483 C 319.4 483 318 484 316.5 487.3 C 315.6 489.4 314 492 313.2 493 C 312 494.3 311 498 310.8 501 L 310.4 505 L 308.2 505 C 306 505 305 506.4 305.5 509 C 306 512.4 304.5 514 300.5 514 L 297 514 L 297 517 L 297 520 L 294.6 521.8 C 293 523 292 524.5 292 525.6 C 292 526.7 291 528.2 289.7 529 L 287.4 530.4 L 285.7 528.3 C 283.2 525.2 282 525 281.3 527.5 C 280.8 529.7 279 532 277 533 L 273.7 534.6 L 271.8 538 C 270.7 540 269 542.4 267.8 543.2 L 265.8 544.7 L 266 548 L 266.3 551.4 L 264.4 553 C 263.3 554 261 556 259 557 C 255.4 558.8 255.4 559 257 561 C 258 562 258 563.3 256.8 565 C 255.7 566.6 255 569 255 571 C 255 572.6 254 575 252.8 576.3 C 250 579.5 250 580 252.3 585 C 253.5 587.4 254 590 254 591 L 254 592.5 L 251.3 591.3 C 248.8 590 248 590.2 245.5 592 C 242.8 594 242 595 241.6 597 C 241 600 240 601 238.4 600 C 237.4 599.5 235.8 599 234.7 599 C 233 599 231.8 600.3 229.8 604 L 227.4 608.2 L 227.4 612 L 227.4 615.6 L 225 617 L 222.7 618.6 L 222.7 622 L 222.7 625.3 L 225.4 627.6 L 228 629.8 L 228 633.2 L 228 636.5 L 225.2 638.7 C 223.5 640 221 641.4 220 642 L 217.7 643 L 217 646 C 216 650.6 215 651.8 211 653 L 207 654.3 L 205.8 656.6 C 205 658 203.8 661.2 203 663.8 C 201.8 668 201 668.6 199.2 667.6 C 197.8 667 197 665.7 197 664.2 C 197 662.6 196 660 195 658.2 C 193 654.7 192.6 651.2 194 648 C 194.8 646 195 644.4 194.5 644.2 C 194 644 191.7 643.5 189.5 643 L 185.3 642.3 L 183.6 640 L 182 637.6 L 182 634.3 L 182 631 L 180 629.8 C 178.2 628.7 176 626.8 175.2 625.6 C 174 624 173 623.5 171.7 624 C 170.5 624.5 168.2 623.7 166.4 622 C 163 619 162.5 618 163.7 615 C 164.7 612.8 164.8 612 164 611 C 163.3 610 162.2 607.7 161.4 605.8 C 160.7 604 159 602 157.8 601 C 156 599.6 155 597 155 593 C 155 590 154.5 588.6 152 587.3 C 150 586 149.3 585 149.3 583 C 149.3 581.4 148 579.5 146.4 578.5 C 143.2 576.4 143 576 142.2 573 C 141.4 570 140 568.2 137.4 567.4 C 135 566.5 133 564.8 131.6 562.2 L 129.5 558 C 128.8 557.7 127 558 125 558.8 L 121 560.5 L 120 563 L 118.8 565.3 L 115 565.3 C 111.4 565.3 111.2 565.2 110.5 563.4 C 110 562.3 108 560.6 106.2 559.7 C 103 558.2 102 555 103.7 551 C 104.7 548.8 105 547 105 545.4 C 105 544 104.2 542 103 540 C 101.4 537 101 535.5 101 533 L 101 530 L 102.7 528 C 104.3 526 105 524 105 520 C 105 517.2 105.7 516 107.8 515.2 C 109.8 514.4 110 514 110 511.4 C 110 509.7 111.2 506 112.5 503 C 113.7 500 114.7 496.2 114.7 494.3 C 114.7 492.3 115.5 491 117.2 490 L 119.8 488.5 L 119.8 485 C 119.8 483.2 119 481.5 118 481.5 C 117 481.5 114.8 479 113.2 476.3 C 111 472.5 110.8 471.5 111.4 468.6 C 111.8 466.8 111 463.8 110 461.7 C 108.8 459 108.6 457.5 109 456.2 C 110 453.6 110 453.3 107.5 450.4 C 104.3 446.8 103.2 443 104 438 L 104.6 434 L 103 430.4 C 101 426 100 422 101.2 418 L 102.2 414.5 L 100 411 C 98.7 409 97 406.8 96 406 C 95 405.3 93 402.7 91.8 400 L 89.6 395.4 L 88.3 398.7 C 87 402.2 86 403 84.7 401 C 84.2 400.3 84.5 398.8 85.5 397 C 86.8 394 86.8 393.3 84.8 389 C 83.5 386 82.5 382.4 82.5 380 C 82.5 375 80.4 369.3 77.2 365 C 75.2 362 74 359.3 74.3 358 L 74.8 356 L 77.7 356 C 80.6 356 81.7 355 83 351 C 83.8 348.6 85 346 86 345 C 87.8 343 92.4 336 93.8 333 C 94.7 331 96 329 97 328 C 98 327 98.7 324.7 98.7 323 C 98.7 321.2 99.8 318.5 101.2 316.8 L 103.7 314 L 103 310.2 L 102.2 306.4 L 105.7 304 C 110.2 301 113.6 295.4 113.6 290.7 C 113.6 287.8 114.7 285 116 284 L 118.2 282 L 118 277.5 C 117.8 273.7 118.2 272.7 121 270 L 123.6 267.4 L 123.6 264.7 C 123.6 263.2 124 261 124.6 260 C 125 259 126 256.3 126 254 C 126 251.7 127 249.4 128.3 248.6 C 131 247 131 247 130 245 C 129.4 243.5 129 241 129 239 C 129 236 128 233.7 126 233.7 C 124 233.7 122 231.8 121.6 229 C 121 224.2 121 224 119.5 221 C 118 218.4 117.6 216 118 213.7 C 118.3 211.7 118 210.5 117.4 210.5 C 116.8 210.5 115 208.7 113.4 206.5 L 110.6 202.5 L 113 200.7 C 114.4 199.7 116.2 198 117 197 C 118 196 119.5 194.2 120.4 193 C 122.3 190 123 186.2 123 177.3 L 123 167 L 126.7 163.5 L 130.4 160 L 131 156 C 131.5 152 133.5 148 136 145 C 138 142.5 139 140 139 137.6 C 139 135 140.2 133 142 132 C 144 131 144.6 130 144.6 128.2 C 144.6 126.4 146 124 148.6 121.3 C 151 118.8 152 117.2 151.7 116.4 C 151.3 115.6 151.7 113.8 152.7 112 C 155 108.6 156 104.5 156 99 C 156 96.2 156.7 94 158.4 92 C 159.8 90 161 89.2 162 89.7 C 164 90.6 166.7 89 168.8 85.8 C 171 82.5 174 80 176 80 C 177 80 179 79 180.2 78 C 181.7 76.6 183.7 75 184.8 74 L 186.7 72 L 188 74 L 189 76 C 190.2 78 191.6 79.5 192 79 C 192.6 78.5 195 77.2 197.6 76 C 200.2 74.7 202.8 72.8 203.4 71.7 C 204.6 69.8 206 67.8 205.8 67 C 205.6 65.6 206.3 64.7 208.5 63 C 211.2 60.8 212 59.8 211.4 58.7 C 211 58 210.5 56 210.5 54 C 210.5 50.4 209 46.8 206 43 C 204.3 40.8 203.2 38.6 203.7 37.8 C 204.3 37 204.3 35.8 203.8 35.2 C 203.3 34.6 203.8 33 205 31.5 C 206 30 206.7 28 206.5 26.8 C 206.2 25 204 20 202.4 18 C 199.5 14 199.3 8 197.8 7.3 Z";

// ==========================================
// 2. COMPONENT: Animated Counter
// ==========================================
const Counter = ({ to, suffix = "", duration = 2.5 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, to, { duration: duration, ease: "easeOut" });
      return controls.stop;
    }
  }, [isInView, count, to, duration]);

  return (
    <motion.div ref={ref} className="text-4xl md:text-6xl font-bold text-white flex items-center justify-center">
      <motion.span>{rounded}</motion.span>
      <span>{suffix}</span>
    </motion.div>
  );
};

// ==========================================
// 3. COMPONENT: Drawing 3D Flag with Congrats
// ==========================================
const AnimatedFlagSection = () => {
  const ref = useRef(null);
  // Only start the animation when this section comes into the user's view
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [showFill, setShowFill] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    if (isInView) {
      // Step 1: Wait for outline to draw, then show 3D Fill
      const fillTimer = setTimeout(() => {
        setShowFill(true);
      }, 3000); 
      
      // Step 2: Show Congrats Message after the fill starts fading in
      const congratsTimer = setTimeout(() => {
        setShowCongrats(true);
      }, 4500);

      return () => {
        clearTimeout(fillTimer);
        clearTimeout(congratsTimer);
      };
    }
  }, [isInView]);

  // Timings for staggered drawing
  const poleTransition = { duration: 1.5, ease: "easeInOut" };
  const flagTransition = { duration: 1.5, delay: 1, ease: "easeInOut" };
  const chakraTransition = { duration: 1, delay: 1.5, ease: "easeInOut" };

  return (
    <section ref={ref} className="w-full min-h-screen bg-zinc-950 flex flex-col items-center justify-center py-20 px-5 border-t border-zinc-900 overflow-hidden">
      
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-wide">
          The Colors of <span className="text-[#FF9933]">Freedom</span>
        </h2>
      </div>

      {/* Flag Container */}
      <div className="w-full max-w-md aspect-[4/5] relative drop-shadow-[0_0_30px_rgba(255,153,51,0.15)] flex items-center justify-center">
        <svg viewBox="0 0 400 500" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="goldPole" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C59327" />
              <stop offset="25%" stopColor="#FDEB82" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="85%" stopColor="#AA7C11" />
              <stop offset="100%" stopColor="#593D00" />
            </linearGradient>

            <linearGradient id="fabricFolds" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#000" stopOpacity="0.5" />
              <stop offset="25%" stopColor="#fff" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#000" stopOpacity="0.1" />
              <stop offset="75%" stopColor="#000" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#fff" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* LAYER 1: OUTLINES (Drawing Effect) */}
          <motion.g 
            initial={{ opacity: 1 }}
            animate={{ opacity: showFill ? 0 : 1 }}
            transition={{ duration: 1 }}
          >
            {/* Pole Outlines */}
            {isInView && (
              <g fill="transparent" stroke="#D4AF37" strokeWidth="2">
                <motion.rect x="83" y="50" width="14" height="410" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.rect x="79" y="45" width="22" height="6" rx="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.circle cx="90" cy="30" r="14" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.rect x="85" y="40" width="10" height="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.path d="M 85 18 L 90 0 L 95 18 Z" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.rect x="75" y="460" width="30" height="10" rx="3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.rect x="65" y="470" width="50" height="12" rx="4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
                <motion.rect x="55" y="482" width="70" height="14" rx="5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={poleTransition} />
              </g>
            )}

            {/* Flag Band Outlines */}
            {isInView && (
              <>
                <motion.path d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 120 Q 270 170, 210 120 T 90 120 Z" fill="transparent" stroke="#FF9933" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition} />
                {/* Made the white band outline slightly gray/white so it pops on dark background */}
                <motion.path d="M 90 120 Q 150 70, 210 120 T 330 120 L 330 170 Q 270 220, 210 170 T 90 170 Z" fill="transparent" stroke="#ffffff" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition} />
                <motion.path d="M 90 170 Q 150 120, 210 170 T 330 170 L 330 220 Q 270 270, 210 220 T 90 220 Z" fill="transparent" stroke="#138808" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={flagTransition} />
              </>
            )}

            {/* Ashoka Chakra Outlines */}
            {isInView && (
              <g transform="translate(210, 145)" fill="transparent">
                <motion.circle cx="0" cy="0" r="20" stroke="#000080" strokeWidth="2.5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={chakraTransition} />
                <motion.circle cx="0" cy="0" r="3.5" fill="#000080" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={chakraTransition} />
                {[...Array(24)].map((_, i) => (
                  <motion.line key={`outline-spoke-${i}`} x1="0" y1="0" x2="0" y2="-20" stroke="#000080" strokeWidth="1.2" transform={`rotate(${i * 15})`} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={chakraTransition} />
                ))}
              </g>
            )}
          </motion.g>

          {/* LAYER 2: 3D FILL (Fades in after drawing) */}
          <motion.g 
            initial={{ opacity: 0 }}
            animate={{ opacity: showFill ? 1 : 0 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <rect x="83" y="50" width="14" height="410" fill="url(#goldPole)" />
            <rect x="79" y="45" width="22" height="6" rx="2" fill="url(#goldPole)" />
            <circle cx="90" cy="30" r="14" fill="url(#goldPole)" />
            <rect x="85" y="40" width="10" height="5" fill="url(#goldPole)" />
            <path d="M 85 18 L 90 0 L 95 18 Z" fill="url(#goldPole)" />
            <rect x="75" y="460" width="30" height="10" rx="3" fill="url(#goldPole)" />
            <rect x="65" y="470" width="50" height="12" rx="4" fill="url(#goldPole)" />
            <rect x="55" y="482" width="70" height="14" rx="5" fill="url(#goldPole)" />

            <path d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 120 Q 270 170, 210 120 T 90 120 Z" fill="#FF9933" />
            <path d="M 90 120 Q 150 70, 210 120 T 330 120 L 330 170 Q 270 220, 210 170 T 90 170 Z" fill="#FFFFFF" />
            <path d="M 90 170 Q 150 120, 210 170 T 330 170 L 330 220 Q 270 270, 210 220 T 90 220 Z" fill="#138808" />

            <g transform="translate(210, 145)">
              <circle cx="0" cy="0" r="20" fill="none" stroke="#000080" strokeWidth="2.5" />
              <circle cx="0" cy="0" r="3.5" fill="#000080" />
              {[...Array(24)].map((_, i) => (
                <line key={`fill-spoke-${i}`} x1="0" y1="0" x2="0" y2="-20" stroke="#000080" strokeWidth="1.2" transform={`rotate(${i * 15})`} />
              ))}
            </g>
            <path d="M 90 70 Q 150 20, 210 70 T 330 70 L 330 220 Q 270 270, 210 220 T 90 220 Z" fill="url(#fabricFolds)" className="pointer-events-none mix-blend-multiply" />
          </motion.g>
        </svg>
      </div>

      {/* CONGRATULATIONS MESSAGE - Fades in upon completion */}
      <AnimatePresence>
        {showCongrats && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", bounce: 0.4 }}
            className="text-center mt-6"
          >
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF9933] via-white to-[#138808] drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
              Happy  Independence Day
            </h1>
            {/* <p className="text-lg md:text-2xl mt-10 font-light tracking-widest text-gray-300">
              Happy <span className="font-bold text-white"></span> 
            </p> */}
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

// ==========================================
// 4. COMPONENT: Interactive Map
// ==========================================
const InteractiveMap = () => {
  const [activeState, setActiveState] = useState(null);
  
  const handleStateClick = () => {
    const nextIndex = activeState ? (statesData.findIndex(s => s.id === activeState.id) + 1) % statesData.length : 0;
    setActiveState(statesData[nextIndex]);
  };

  return (
    <div className="flex flex-col md:flex-row items-center justify-center w-full min-h-screen py-10 px-5 gap-10 bg-black">
      <div className="w-full md:w-1/2 flex justify-center relative">
        <svg viewBox="0 0 500 700" className="w-full max-w-lg filter drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
          <path 
            d={indiaPath}
            fill={activeState ? "#2a2a2a" : "#1a1a1a"} 
            stroke="#333" 
            strokeWidth="2"
            className="cursor-pointer transition-colors duration-300 hover:fill-[#60A5FA]"
            onClick={handleStateClick}
          />
        </svg>
      </div>

      <div className="w-full md:w-1/2 h-[400px] flex items-center">
        <AnimatePresence mode="wait">
          {activeState ? (
            <motion.div
              key={activeState.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-zinc-900/80 border border-[#5E6303] p-8 rounded-2xl w-full max-w-lg backdrop-blur-md shadow-[0_0_20px_rgba(94,99,3,0.3)]"
            >
              <h3 className="text-3xl font-bold text-[#60A5FA] mb-4">{activeState.name}</h3>
              <div className="space-y-4 text-gray-300">
                <p><strong className="text-white">Landmark:</strong> {activeState.landmark}</p>
                <p><strong className="text-white">Population:</strong> {activeState.population}</p>
                <p><strong className="text-white">Culture:</strong> {activeState.culture}</p>
                <p><strong className="text-white">Personalities:</strong> {activeState.personalities}</p>
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-gray-500 text-xl border border-dashed border-[#333] p-10 rounded-2xl w-full max-w-lg text-center transition-colors duration-300 hover:border-[#60A5FA]"
            >
              Click on the map to explore 🇮🇳
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// ==========================================
// 5. MAIN APP COMPONENT
// ==========================================
export default function IndiaMap() {
  const [showTricolor, setShowTricolor] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTricolor(true);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-[#60A5FA] selection:text-black">
      
      

      {/* 2. ANIMATED FLAG SECTION WITH CONGRATS */}
      <AnimatedFlagSection />

   

     
      <section className="py-20 bg-zinc-950 border-t border-[#5E6303]/30">
        <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-white tracking-wide">
          India in <span className="text-[#60A5FA]">Numbers</span>
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-6xl mx-auto px-5 text-center">
          <div>
            <Counter to={28} />
            <p className="text-[#60A5FA] mt-2 font-medium tracking-wider">STATES</p>
          </div>
          <div>
            <Counter to={8} />
            <p className="text-[#60A5FA] mt-2 font-medium tracking-wider">UNION TERRITORIES</p>
          </div>
          <div>
            <Counter to={22} />
            <p className="text-[#60A5FA] mt-2 font-medium tracking-wider">OFFICIAL LANGUAGES</p>
          </div>
          <div>
            <Counter to={5000} suffix="+" />
            <p className="text-[#60A5FA] mt-2 font-medium tracking-wider">YEARS OF CIVILIZATION</p>
          </div>
        </div>
      </section>

   
      <footer className="w-full py-20 flex flex-col items-center justify-center bg-black relative overflow-hidden">
        <div className="absolute top-0 w-full h-1 bg-gradient-to-r from-[#FF9933] via-white to-[#138808]" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <p className="text-xl md:text-3xl text-[#60A5FA] font-light mb-8 italic">
            "From lines of code to lines on the map. 🇮🇳"
          </p>
          <h2 className="text-5xl md:text-7xl font-bold text-white mb-4">
            जय हिन्द 🇮🇳
          </h2>
          <p className="text-lg md:text-2xl text-[#FF9933] tracking-widest uppercase">
            Happy Independence Day
          </p>
        </motion.div>
      </footer>

    </div>
  );
}