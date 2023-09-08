export default ({ src, id, exists, defer, attrs }) => {
    return new Promise((resolve, reject) => {

        if (exists && exists()) return resolve();

        const foundLinkTag = id ? document.querySelector(`link[id='${id}']`) : undefined;
        const linkTag = foundLinkTag || document.createElement("link");

        // onload
        const prevOnload = linkTag.onload;
        linkTag.onload = (event) => {
            resolve();
            prevOnload && prevOnload(event);
        };

        // onerror
        const prevOnError = linkTag.onload;
        linkTag.onerror = (event) => {
            reject(`${src}`);
            prevOnError && prevOnError(event);
        };

        if (!foundLinkTag) {
            linkTag.rel = "stylesheet";

            if (defer === true) linkTag.defer = true;
            else linkTag.async = true;

            if (attrs)
                for (var key in attrs)
                    linkTag.setAttribute(key, attrs[key]);

            linkTag.href = src;
            id ? linkTag.id = id : undefined;

            document.head.appendChild(linkTag);
        }
    });
}