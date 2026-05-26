package com.taskapp

import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.view.Gravity
import androidx.appcompat.widget.AppCompatTextView
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.facebook.react.uimanager.annotations.ReactProp
import kotlin.math.abs

class AvatarViewManager : SimpleViewManager<AppCompatTextView>() {
    override fun getName() = "AvatarView"

    override fun createViewInstance(reactContext: ThemedReactContext): AppCompatTextView {
        return AppCompatTextView(reactContext).apply {
            gravity = Gravity.CENTER
            setTextColor(Color.WHITE)
            textSize = 16f
        }
    }

    @ReactProp(name = "name")
    fun setName(view: AppCompatTextView, name: String?) {
        if (name.isNullOrBlank()) return
        
        val initials = name.split(" ").take(2).mapNotNull { it.firstOrNull()?.uppercase() }.joinToString("")
        view.text = initials

        // Hash code to color
        val hash = abs(name.hashCode())
        val r = (hash and 0xFF0000) shr 16
        val g = (hash and 0x00FF00) shr 8
        val b = hash and 0x0000FF
        val color = Color.rgb(r % 128 + 100, g % 128 + 100, b % 128 + 100)

        val drawable = GradientDrawable().apply {
            shape = GradientDrawable.OVAL
            setColor(color)
        }
        view.background = drawable
    }
}
