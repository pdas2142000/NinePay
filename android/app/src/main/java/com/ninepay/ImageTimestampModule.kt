package com.ninepay

import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import com.facebook.react.bridge.*

import java.io.File
import java.io.FileOutputStream
import java.text.SimpleDateFormat
import java.util.*

class ImageTimestampModule(
    reactContext: ReactApplicationContext
) : ReactContextBaseJavaModule(reactContext) {

    override fun getName() = "ImageTimestamp"

    @ReactMethod
    fun addTimestamp(
        imagePath: String,
        promise: Promise
    ) {
        try {
            val bitmap =
                BitmapFactory.decodeFile(imagePath)

            val canvas = Canvas(bitmap)

            val paint = Paint().apply {
                color = Color.WHITE
                textSize = 40f
                isAntiAlias = true
                setShadowLayer(
                    5f,
                    2f,
                    2f,
                    Color.BLACK
                )
            }

            val timestamp =
                SimpleDateFormat(
                    "dd/MM/yyyy hh:mm a",
                    Locale.getDefault()
                ).format(Date())

            canvas.drawText(
                timestamp,
                30f,
                bitmap.height - 50f,
                paint
            )

            val outputFile = File(
                reactApplicationContext.cacheDir,
                "timestamp_${System.currentTimeMillis()}.jpg"
            )

            FileOutputStream(outputFile).use {
                bitmap.compress(
                    android.graphics.Bitmap.CompressFormat.JPEG,
                    90,
                    it
                )
            }

            promise.resolve(outputFile.absolutePath)
        } catch (e: Exception) {
            promise.reject(
                "TIMESTAMP_ERROR",
                e.message
            )
        }
    }
}