const LOG = `09:12:04 cart.open guest 8f2c
09:12:31 code.add WELCOME15
09:13:02 auth.sign_in maya
09:13:02 cart.load saved 51aa
09:13:02 cart.merge items=2
09:13:02 cart.merge code=null
09:13:03 cart.drop guest 8f2c
09:13:09 total 92.00
09:13:11 checkout.view
09:13:40 code.add WELCOME15
09:13:41 code.reject used
`;

const ORDERS = `order,code,total
20418,,92.00
20419,SPRING,51.00
20420,,28.00
20421,,64.00
20422,PARTNER,77.00
20423,,156.00
20424,,92.00
`;

const texts = {
    'cart.log': LOG,
    'orders.csv': ORDERS
};

const images = {
    'Guest.webp': '/attachments/guest.webp',
    'Signed in.webp': '/attachments/signed-in.webp',
    'Guest checkout.webp': '/attachments/guest-wide.webp',
    'Signed in checkout.webp': '/attachments/signed-in-wide.webp'
};

export type DemoAttachment = keyof typeof texts | keyof typeof images;

function isText(name: DemoAttachment): name is keyof typeof texts {
    return name in texts;
}

/** Sample files that the docs attach on their own, so previews have something to show. */
export function loadDemoAttachments(names: DemoAttachment[]) {
    return Promise.all(
        names.map(async (name) => {
            if (isText(name)) {
                return new File([texts[name]], name, {
                    type: 'text/plain',
                    lastModified: 1
                });
            }

            const response = await fetch(images[name]);

            return new File([await response.blob()], name, {
                type: 'image/webp',
                lastModified: 1
            });
        })
    );
}
