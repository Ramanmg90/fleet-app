package ir.demo.fleet;

import android.Manifest;
import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.MediaStore;
import android.speech.RecognizerIntent;
import android.speech.tts.TextToSpeech;
import android.util.Base64;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.util.ArrayList;
import java.util.Locale;

public class MainActivity extends Activity {
    private static final int REQ_PHOTO = 1;
    private static final int REQ_SPEECH = 2;
    private static final String CHANNEL = "reminders";

    private WebView web;
    private TextToSpeech tts;
    private boolean ttsReady;
    private String pendingKey = "";
    private int notificationId = 1;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        if (state != null) pendingKey = state.getString("key", "");

        if (Build.VERSION.SDK_INT >= 26) {
            getSystemService(NotificationManager.class).createNotificationChannel(
                    new NotificationChannel(CHANNEL, "یادآوری‌ها", NotificationManager.IMPORTANCE_DEFAULT));
        }
        if (Build.VERSION.SDK_INT >= 33
                && checkSelfPermission(Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) {
            requestPermissions(new String[]{Manifest.permission.POST_NOTIFICATIONS}, 0);
        }

        tts = new TextToSpeech(this, status -> {
            if (status == TextToSpeech.SUCCESS) {
                int result = tts.setLanguage(new Locale("fa", "IR"));
                ttsReady = result >= TextToSpeech.LANG_AVAILABLE;
            }
        });

        web = new WebView(this);
        WebSettings settings = web.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        web.addJavascriptInterface(new Bridge(), "Native");
        web.setWebChromeClient(new WebChromeClient()); // برای پنجره‌های confirm
        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return true; // هیچ صفحه بیرونی باز نمی‌شود
            }
        });
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        out.putString("key", pendingKey);
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        web.evaluateJavascript("window.appBack()", handled -> {
            if (!"true".equals(handled)) finish();
        });
    }

    @Override
    protected void onDestroy() {
        if (tts != null) tts.shutdown();
        super.onDestroy();
    }

    @Override
    protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request, result, data);
        if (result != RESULT_OK || data == null) return;
        if (request == REQ_PHOTO && data.getExtras() != null) {
            Bitmap bitmap = (Bitmap) data.getExtras().get("data");
            if (bitmap == null) return;
            ByteArrayOutputStream bytes = new ByteArrayOutputStream();
            bitmap.compress(Bitmap.CompressFormat.JPEG, 80, bytes);
            send("onPhoto", "data:image/jpeg;base64," + Base64.encodeToString(bytes.toByteArray(), Base64.NO_WRAP));
        } else if (request == REQ_SPEECH) {
            ArrayList<String> texts = data.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS);
            if (texts != null && !texts.isEmpty()) send("onSpeech", texts.get(0));
        }
    }

    private void send(String function, String value) {
        web.evaluateJavascript("window." + function + "(" + JSONObject.quote(pendingKey) + ","
                + JSONObject.quote(value) + ")", null);
    }

    private void start(Intent intent, int request, String error) {
        try {
            startActivityForResult(intent, request);
        } catch (Exception e) {
            Toast.makeText(this, error, Toast.LENGTH_LONG).show();
        }
    }

    private class Bridge {
        @JavascriptInterface
        public void takePhoto(String key) {
            runOnUiThread(() -> {
                pendingKey = key;
                start(new Intent(MediaStore.ACTION_IMAGE_CAPTURE), REQ_PHOTO, "دوربین پیدا نشد");
            });
        }

        @JavascriptInterface
        public void listen(String key) {
            runOnUiThread(() -> {
                pendingKey = key;
                Intent intent = new Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                intent.putExtra(RecognizerIntent.EXTRA_LANGUAGE, "fa-IR");
                start(intent, REQ_SPEECH, "تشخیص گفتار روی این گوشی نیست");
            });
        }

        @JavascriptInterface
        public void speak(String text) {
            runOnUiThread(() -> {
                if (ttsReady) {
                    tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "page");
                } else {
                    Toast.makeText(MainActivity.this, "صدای فارسی روی این گوشی نصب نیست", Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        public void dial(String number) {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_DIAL, Uri.parse("tel:" + Uri.encode(number))));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "تماس ممکن نیست", Toast.LENGTH_LONG).show();
                }
            });
        }

        @JavascriptInterface
        @SuppressWarnings("deprecation")
        public void notify(String title, String text) {
            runOnUiThread(() -> {
                Notification.Builder builder = Build.VERSION.SDK_INT >= 26
                        ? new Notification.Builder(MainActivity.this, CHANNEL)
                        : new Notification.Builder(MainActivity.this);
                builder.setSmallIcon(R.drawable.ic_app)
                        .setContentTitle(title)
                        .setContentText(text)
                        .setStyle(new Notification.BigTextStyle().bigText(text));
                getSystemService(NotificationManager.class).notify(notificationId++, builder.build());
            });
        }
    }
}
