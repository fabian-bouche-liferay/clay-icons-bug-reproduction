import React from 'react';
import { createRoot } from 'react-dom/client';
import Sample from './Sample';

class SampleWebComponent extends HTMLElement {

    constructor() {
        super();
        this._reactRoot = null;
        this._rootInstance = null;
    }

    connectedCallback() {
        if (!this.querySelector('.react-root')) {
            const reactRoot = document.createElement('div');
            reactRoot.className = 'react-root';
            this.appendChild(reactRoot);
        }

        this._renderReact();
    }

    disconnectedCallback() {
        if (this._rootInstance) {
            this._rootInstance.unmount();
            this._rootInstance = null;
        }
    }

    _renderReact() {
        const reactRoot = this.querySelector('.react-root');
        if (reactRoot) {
            if (!this._rootInstance) {
                this._rootInstance = createRoot(reactRoot);
            }

            const props = this._getPropsFromAttributes();

            this._rootInstance.render(
                <Sample {...props} />
            );
        }
    }

    _getPropsFromAttributes() {
        return {
        };
    }
}

const SAMPLE_ELEMENT_ID = 'sample-cx';

if (!customElements.get(SAMPLE_ELEMENT_ID)) {
    customElements.define(SAMPLE_ELEMENT_ID, SampleWebComponent);
}