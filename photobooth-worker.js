// Forward Locket Photobooth requests to the configured worker.
(function () {
    try {
        if (typeof $request === "undefined" || !$request) return $done({});

        var headers = Object.assign({}, $request.headers || {});
        // Let the proxy use the destination host instead of the original Locket API host.
        delete headers.Host;
        delete headers.host;
        headers.host = "locket-vip.mhiep20077.workers.dev";
        headers["X-Module-Origin"] = "Locket_YouTube";

        return $done({
            url: "https://locket-vip.mhiep20077.workers.dev/generateFilteredImage?module=Locket_YouTube",
            headers: headers
        });
    } catch (e) {
        return $done({});
    }
})();
