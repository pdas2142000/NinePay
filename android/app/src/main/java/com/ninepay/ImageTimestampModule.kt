package uat.com.ninepay

import android.graphics.Bitmap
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
            // 1. CLEAN THE PATH: Remove "file://" prefix if it exists
            val cleanPath = imagePath.replace("file://", "")

            // 2. Decode the file using the cleaned raw path
            val originalBitmap = BitmapFactory.decodeFile(cleanPath)

            if (originalBitmap == null) {
                promise.reject(
                    "BITMAP_ERROR",
                    "Unable to decode image at path: $cleanPath"
                )
                return
            }

            // ... Your remaining code stays exactly the same ...
            val bitmap = originalBitmap.copy(
                Bitmap.Config.ARGB_8888,
                true
            )

            val canvas = Canvas(bitmap)

            val paint = Paint().apply {
                color = Color.WHITE
                textSize = bitmap.width * 0.04f
                isAntiAlias = true

                setShadowLayer(
                    8f,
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
                    Bitmap.CompressFormat.JPEG,
                    95,
                    it
                )
            }

            // 3. RECOMMENDATION: Pre-prepend 'file://' here so React Native <Image> component reads it seamlessly
            promise.resolve("file://${outputFile.absolutePath}")

        } catch (e: Exception) {
            e.printStackTrace()

            promise.reject(
                "TIMESTAMP_ERROR",
                e.message,
                e
            )
        }
    }
}