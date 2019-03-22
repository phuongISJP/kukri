import { Component } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';

@Component( {
    templateUrl: 'sign-up.component.html'
})

export class TestComponent {
    public editorContent = `<h3>I am Example content</h3>`;
    public editorOptions = {
      placeholder: "insert content...",
      theme:"snow"
    };
}